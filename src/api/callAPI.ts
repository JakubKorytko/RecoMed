import availableAPIs from './availableAPIs';
import { APIRequestError } from './bindRoutes';
import APIStatus from './status';
import type { Split } from 'type-fest';
import type { API, APIMethods, Middleware } from './internal.types';
import type { APIResult, APIValue } from './apiTypes';

const getNavigator = () => {
  if (typeof globalThis === 'undefined') return undefined;
  return (globalThis as { navigator?: { onLine?: boolean } }).navigator;
};

const isOffline = () => {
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

  return api[typedName] as (
    params: Parameters<APIMethods[T]>[0],
    options?: RequestInit,
  ) => ReturnType<APIMethods[T]>;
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

const callAPI = async <const T extends keyof APIMethods>(
  api: T,
  params: Parameters<APIMethods[T]>[0],
): Promise<APIResult<T>> => {
  if (isOffline()) {
    return { value: null as APIValue<T>, status: APIStatus.offline };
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
    );

    const value = await getMethod(api)(params, options);
    return { value, status: APIStatus.success };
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
      };
    }

    if (isOffline()) {
      return { value: null as APIValue<T>, status: APIStatus.offline };
    }

    if (isNetworkError(error)) {
      return { value: null as APIValue<T>, status: APIStatus.fatal };
    }

    return { value: null as APIValue<T>, status: APIStatus.failed };
  }
};

export default callAPI;
