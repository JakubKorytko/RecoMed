import values from '@src/values';
import Storage from '@src/Storage';
import { isDemo } from '@src/utils/featureFlags';
import DjangoTransform from '@api/helpers/transformer';
import isDeployedEnvironment from '@src/utils/deployment';
import fetchWithTimeout from './fetchWithTimeout';
import withIdempotencyKey from './idempotency';
import type { Entries } from 'type-fest';
import type { RouteParams } from '@api/types/internal.types';
import type {
  BindOptions,
  BoundApiMap,
  PostType,
  RequestMethod,
  RequestOptions,
} from '@api/types/bindRoutes.types';

const defaultHeaders: HeadersInit = {
  'Content-Type': 'application/json',
};

const urlWithParams = <T extends `/${string}`>(
  route: T,
  params: RouteParams<T> | undefined,
) => {
  if (!params) return route;
  return route.replaceAll(/:(\w+)/g, (_, key) =>
    encodeURIComponent(params[key as keyof typeof params]),
  );
};

const readCalls = new WeakSet<object>();

/** Whether the endpoint only reads, so a write can make its earlier answer stale. */
const isReadCall = (call: object) => readCalls.has(call);

class APIRequestError extends Error {
  status: number;
  data: unknown;

  constructor(status: number, statusText: string, data: unknown = null) {
    super(`API request failed: ${status} ${statusText}`);
    this.name = 'APIRequestError';
    this.status = status;
    this.data = data;
  }
}

function APIEndpoint<T extends `/${string}`>(route: T) {
  const buildHeaders = (options: RequestOptions, isFormData: boolean) => {
    const headers = new Headers(isFormData ? undefined : defaultHeaders);
    if (options.headers) {
      new Headers(options.headers).forEach((value, key) => {
        headers.set(key, value);
      });
    }
    if (isFormData) {
      headers.delete('Content-Type');
    }
    return headers;
  };

  const formatRequestBody = (body: FormData | undefined) => {
    if (!body) return undefined;
    if (body instanceof FormData) return body;
    return JSON.stringify(DjangoTransform.to(body));
  };

  const makeRequest =
    (method: RequestMethod) =>
    <B extends object | FormData | undefined, R extends object, RT = R>({
      transform,
      ...defaults
    }: BindOptions<R, RT> = {}) => {
      return async (
        { params, body }: PostType<T, B>,
        options: RequestOptions = {},
      ): Promise<(typeof transform extends undefined ? R : RT) | null> => {
        const url = urlWithParams(route, params);
        try {
          const data = await apiRequest<R>(url, {
            ...defaults,
            ...options,
            method,
            headers: buildHeaders(options, body instanceof FormData),
            body: formatRequestBody(body),
          });
          return transform ? transform(data) : (data as RT);
        } catch (error) {
          if (!isDeployedEnvironment()) {
            console.log(error);
          }
          throw error;
        }
      };
    };

  return {
    get: <R extends object, RT = R>({
      transform,
      ...defaults
    }: BindOptions<R, RT> = {}) => {
      const read = async (
        params: RouteParams<T>,
        options: RequestOptions = {},
      ): Promise<(typeof transform extends undefined ? R : RT) | null> => {
        const url = urlWithParams(route, params);
        try {
          const data = await apiRequest<R>(url, {
            ...defaults,
            ...options,
            method: 'GET',
            headers: buildHeaders(options, false),
          });
          return transform ? transform(data) : (data as RT);
        } catch (error) {
          if (!isDeployedEnvironment()) {
            console.log(error);
          }
          throw error;
        }
      };
      readCalls.add(read);
      return read;
    },
    post: makeRequest('POST'),
    patch: makeRequest('PATCH'),
    delete: makeRequest('DELETE'),
  };
}

const apiRequest = <T extends object>(
  endpoint: string,
  options: RequestOptions = {},
) =>
  withIdempotencyKey(endpoint, options, (prepared) =>
    sendRequest<T>(endpoint, prepared),
  );

async function sendRequest<T extends object>(
  endpoint: string,
  options: RequestOptions = {},
) {
  const url = `${values.apiUrl}${endpoint}`;

  const isFormData = options.body instanceof FormData;
  const sandbox = isDemo()
    ? await Storage.getItem(Storage.keys.demoSandbox)
    : null;
  const response = await fetchWithTimeout(url, {
    ...options,
    credentials: 'include',
    headers: (() => {
      const headers = new Headers(isFormData ? undefined : defaultHeaders);
      if (options.headers) {
        new Headers(options.headers).forEach((value, key) => {
          headers.set(key, value);
        });
      }
      if (isFormData) {
        headers.delete('Content-Type');
      }
      if (sandbox) {
        headers.set('X-Demo-Sandbox', sandbox);
      }
      return headers;
    })(),
  });

  if (!response.ok) {
    let errorData: unknown;
    const contentType = response.headers.get('content-type');
    if (contentType?.includes('application/json')) {
      errorData = await response.json();
    } else {
      errorData = await response.text();
    }
    throw new APIRequestError(response.status, response.statusText, errorData);
  }

  // 204 - no content
  if (response.status === 204) {
    return {} as T;
  }

  const contentType = response.headers.get('content-type');

  if (!contentType?.includes('application/json')) {
    throw new Error(`API returned unexpected content type: ${contentType}`);
  }

  const data = (await response.json()) as T;

  const keys = Object.keys(data);

  if (keys.find((key) => key.includes('_'))) {
    console.error(
      'API response contains underscored keys, representation of the API response is incorrect. ' +
        'DjangoTransform.from is used to prevent app from crashing. This needs to be fixed.',
    );
    return DjangoTransform.from(data) as T;
  }

  return data;
}

function bindRoutes<T extends Record<string, `/${string}`>>(routes: T) {
  const entries = Object.entries(routes) as Entries<T>;
  const api: BoundApiMap = {};

  for (const [key, value] of entries) {
    api[key] = APIEndpoint(value);
  }

  return api as {
    // eslint-disable-next-line no-restricted-syntax -- One entry per route key; return type is APIEndpoint's inferred union.
    [K in keyof T]: ReturnType<typeof APIEndpoint<T[K]>>;
  };
}

export default bindRoutes;
export { APIRequestError, isReadCall };
