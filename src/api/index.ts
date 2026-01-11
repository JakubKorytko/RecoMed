import { useEffect, useState } from 'react';
import availableAPIs from './availableAPIs';
import type { Split } from 'type-fest';
import type { APIMethods, WithUndefined } from './internal.types';

const getMethod = <const T extends keyof APIMethods>(apiMethod: T) => {
  const [apiName, methodName] = apiMethod.split('$') as Split<
    T,
    '$',
    { strictLiteralChecks: true }
  >;

  const api = availableAPIs[apiName];
  const name = `$${methodName}`;

  if (!(name in api)) {
    throw new Error(`API ${apiName} does not have method ${methodName}`);
  }

  const typedName = name as keyof typeof api;

  return api[typedName] as (
    ...params: Parameters<APIMethods[T]>
  ) => ReturnType<APIMethods[T]>;
};

const callAPI = async <const T extends keyof APIMethods>(
  api: T,
  ...params: Parameters<APIMethods[T]>
): Promise<Awaited<ReturnType<APIMethods[T]>> | null> => {
  try {
    return await getMethod(api)(...params);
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
  placeholder: Awaited<ReturnType<APIMethods[T]>>,
  ...params: WithUndefined<Parameters<APIMethods[T]>>
): [Awaited<ReturnType<APIMethods[T]>>, () => Promise<void>, boolean];
function useWeakAPI<const T extends keyof APIMethods>(
  api: T,
  placeholder?: null,
  ...params: WithUndefined<Parameters<APIMethods[T]>>
): [Awaited<ReturnType<APIMethods[T]>> | null, () => Promise<void>, boolean];
function useWeakAPI<const T extends keyof APIMethods>(
  api: T,
  placeholder: Awaited<ReturnType<APIMethods[T]>> | null = null,
  ...params: WithUndefined<Parameters<APIMethods[T]>>
) {
  const [data, setData] = useState<{
    value: Awaited<ReturnType<APIMethods[T]>> | typeof placeholder;
    isLoading: boolean;
  }>({
    value: placeholder,
    isLoading: true,
  });

  const fetchData = async () => {
    if (params.some((p) => p === undefined)) {
      return;
    }

    const result = await callAPI(api, ...(params as Parameters<APIMethods[T]>));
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
  placeholder: Awaited<ReturnType<APIMethods[T]>>,
  ...params: Parameters<APIMethods[T]>
): [Awaited<ReturnType<APIMethods[T]>>, () => Promise<void>, boolean];
function useAPI<const T extends keyof APIMethods>(
  api: T,
  placeholder?: null,
  ...params: Parameters<APIMethods[T]>
): [Awaited<ReturnType<APIMethods[T]>> | null, () => Promise<void>, boolean];
function useAPI<const T extends keyof APIMethods>(
  api: T,
  placeholder: Awaited<ReturnType<APIMethods[T]>> | null = null,
  ...params: Parameters<APIMethods[T]>
) {
  const [data, setData] = useState<{
    value: Awaited<ReturnType<APIMethods[T]>> | typeof placeholder;
    isLoading: boolean;
  }>({
    value: placeholder,
    isLoading: true,
  });

  const fetchData = async () => {
    const result = await callAPI(api, ...params);
    setData({ value: result ?? placeholder, isLoading: false });
  };

  useEffect(() => {
    void fetchData();
  }, []);

  return [data.value, fetchData, data.isLoading];
}

export { callAPI, useAPI, useWeakAPI };
export type * as APITypes from './types';
