import { devSettings } from '@src/context/DevSettings';
import values from '@src/values';
import availableAPIs from '@api/endpoints';
import APISessionCache from '@api/cache';
import { APIRequestError } from '@api/helpers/bindRoutes';
import APIStatus from '@api/APIStatus';
import { buildCallAPIKey, dedupeCallAPI } from './dedupe';
import type { Split } from 'type-fest';
import type { API, APIMethods, Middleware } from '@api/types/internal.types';
import type { APIResult, APIValue } from '@api/types/apiTypes';

const getNavigator = () => {
  if (typeof globalThis === 'undefined') return undefined;
  return (globalThis as { navigator?: { onLine?: boolean } }).navigator;
};

const isOffline = () => {
  if (devSettings.store.forcedOffline) return true;
  const navigatorRef = getNavigator();
  if (!navigatorRef) return false;
  if (!('onLine' in navigatorRef)) return false;
  return navigatorRef.onLine === false;
};

const isNetworkError = (error: unknown) => {
  if (!(error instanceof TypeError)) return false;
  return /Network request failed|Failed to fetch/i.test(error.message);
};

const splitAPIMethod = <const T extends keyof APIMethods>(apiMethod: T) => {
  return apiMethod.split('$') as Split<T, '$', { strictLiteralChecks: true }>;
};

const getMethod = <const T extends keyof APIMethods>(apiMethod: T) => {
  const [apiName, methodName] = splitAPIMethod(apiMethod);

  const api = availableAPIs[apiName];
  const name = `$${methodName}`;

  if (!(name in api)) {
    throw new Error(`API ${apiName} does not have method ${methodName}`);
  }

  const typedName = name as keyof typeof api;

  /* eslint-disable no-restricted-syntax -- Mirrors generated APIMethods[T] return; cannot name one concrete type. */
  return api[typedName] as (
    params: Parameters<APIMethods[T]>[0],
    options?: RequestInit,
  ) => ReturnType<APIMethods[T]>;
  /* eslint-enable no-restricted-syntax */
};

const getOptions = <const T extends keyof APIMethods>(
  apiMethod: T,
): {
  middlewares: Middleware[];
  options: RequestInit;
} => {
  const [apiName, methodName] = splitAPIMethod(apiMethod);

  const api: API = availableAPIs[apiName];

  const staticOptionsKey = `opt$${methodName}` as const;

  if (staticOptionsKey in api) {
    const options = { ...api[staticOptionsKey] };

    const { middlewares = [] } = options;

    delete options.middlewares;

    return { middlewares, options };
  }

  return {
    middlewares: [],
    options: {},
  };
};

const executeCallAPI = async <const T extends keyof APIMethods>(
  api: T,
  params: Parameters<APIMethods[T]>[0],
): Promise<APIResult<T>> => {
  if (isOffline()) {
    return {
      value: null as APIValue<T>,
      status: APIStatus.offline,
      error: null,
    };
  }

  try {
    const { middlewares, options } = getOptions(api);

    console.log(
      `Calling API ${api} with params`,
      params,
      'and options',
      options,
      'along with middlewares',
      middlewares,
      'on url',
      values.apiUrl,
    );

    const value = await getMethod(api)(params, options);
    return { value, status: APIStatus.success, error: null };
  } catch (error) {
    console.error(
      `Error loading data for call ${api} with params`,
      params,
      error,
    );

    if (error instanceof APIRequestError) {
      return {
        value: null as APIValue<T>,
        status: error.status >= 500 ? APIStatus.fatal : APIStatus.failed,
        error: error.data ?? error.message,
      };
    }

    if (isOffline()) {
      return {
        value: null as APIValue<T>,
        status: APIStatus.offline,
        error: null,
      };
    }

    if (isNetworkError(error)) {
      return {
        value: null as APIValue<T>,
        status: APIStatus.fatal,
        error: error instanceof Error ? error.message : null,
      };
    }

    return {
      value: null as APIValue<T>,
      status: APIStatus.failed,
      error: error instanceof Error ? error.message : null,
    };
  }
};

/** Each websocket needs its own one-time ticket; deduping would reuse an already-consumed ticket. */
const CALL_API_NO_DEDUPE = new Set<keyof APIMethods>([
  'user$createWebSocketTicket',
]);

const callAPI = async <const T extends keyof APIMethods>(
  api: T,
  params: Parameters<APIMethods[T]>[0],
): Promise<APIResult<T>> => {
  if (CALL_API_NO_DEDUPE.has(api)) {
    return executeCallAPI(api, params);
  }

  const { options } = getOptions(api);
  const dedupeKey = buildCallAPIKey(api, params, options);

  const result = await dedupeCallAPI(dedupeKey, () =>
    executeCallAPI(api, params),
  );

  if (result.status === APIStatus.success) {
    APISessionCache.setSessionCacheEntry(
      APISessionCache.buildSessionCacheKey(api, params),
      result.value,
      result.status,
    );
  }

  return result;
};

export default callAPI;
