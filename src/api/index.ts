import { useEffect, useState } from 'react';
import availableAPIs from './availableAPIs';
import type {
  API,
  APIMethods,
  Middleware,
  WithUndefined,
} from './internal.types';
import type { Split } from 'type-fest';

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
): Promise<Awaited<ReturnType<APIMethods[T]>> | null> => {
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

    return await getMethod(api)(params, options);
  } catch (error) {
    console.error(
      `Error loading data for call ${api} with params`,
      params,
      error,
    );
    return null;
  }
};

function useWeakAPI<const T extends keyof APIMethods>(
  api: T,
  params: WithUndefined<Parameters<APIMethods[T]>[0]>,
  placeholder: NonNullable<Awaited<ReturnType<APIMethods[T]>>>,
): [
  NonNullable<Awaited<ReturnType<APIMethods[T]>>>,
  () => Promise<void>,
  boolean,
];
function useWeakAPI<const T extends keyof APIMethods>(
  api: T,
  params: WithUndefined<Parameters<APIMethods[T]>[0]>,
  placeholder?: null,
): [Awaited<ReturnType<APIMethods[T]>> | null, () => Promise<void>, boolean];
function useWeakAPI<const T extends keyof APIMethods>(
  api: T,
  params: WithUndefined<Parameters<APIMethods[T]>[0]>,
  placeholder: Awaited<ReturnType<APIMethods[T]>> | null = null,
) {
  const [data, setData] = useState<{
    value: Awaited<ReturnType<APIMethods[T]>> | typeof placeholder;
    isLoading: boolean;
  }>({
    value: placeholder,
    isLoading: true,
  });

  const fetchData = async () => {
    if (Object.values(params).some((p) => p === undefined)) {
      return;
    }

    const result = await callAPI(api, params);
    setData({
      value: result ?? placeholder,
      isLoading: false,
    });
  };

  useEffect(() => {
    void fetchData();
  }, []);

  return [data.value, fetchData, data.isLoading];
}

function useAPI<const T extends keyof APIMethods>(
  api: T,
  params: Parameters<APIMethods[T]>[0],
  placeholder: NonNullable<Awaited<ReturnType<APIMethods[T]>>>,
): [
  NonNullable<Awaited<ReturnType<APIMethods[T]>>>,
  () => Promise<void>,
  boolean,
];
function useAPI<const T extends keyof APIMethods>(
  api: T,
  params: Parameters<APIMethods[T]>[0],
  placeholder?: null,
): [Awaited<ReturnType<APIMethods[T]>> | null, () => Promise<void>, boolean];
function useAPI<const T extends keyof APIMethods>(
  api: T,
  params: Parameters<APIMethods[T]>[0],
  placeholder: Awaited<ReturnType<APIMethods[T]>> | null = null,
) {
  const [data, setData] = useState<{
    value: Awaited<ReturnType<APIMethods[T]>> | typeof placeholder;
    isLoading: boolean;
  }>({
    value: placeholder,
    isLoading: true,
  });

  const fetchData = async () => {
    const result = await callAPI(api, params);
    setData({ value: result ?? placeholder, isLoading: false });
  };

  useEffect(() => {
    void fetchData();
  }, []);

  return [data.value, fetchData, data.isLoading];
}

export { callAPI, useAPI, useWeakAPI };
export type * as APITypes from './types';
