import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import DataPreserve from '@api/helpers/fetchedDataPreserve';
import APIStatus from '@api/APIStatus';
import APISessionCache from '@api/cache';
import useRegisterFetchedData from '@api/hooks/useRegisterFetchedData';
import { createFetchRun } from './fetch';
import {
  buildInitialApiResult,
  getParamsKey,
  hasUndefinedParams,
} from './helpers';
import type { APIMethods } from '@api/types/internal.types';
import type { APIResult, APIValue } from '@api/types/apiTypes';
import type {
  APIHookBaseOptions,
  APIHookBaseOptionsWithPlaceholder,
  APIHookOptions,
  APIHookReturn,
  APIHookReturnWithPlaceholder,
  OptionsArg,
  WeakAPIHookOptions,
  WeakAPIHookOptionsWithPlaceholder,
} from '@api/types/useAPI.types';

/**
 * Hook for API calls with strong inference.
 *
 * Overload rules:
 * - `options` are optional only when the API params are an empty object.
 * - If `placeholder` is provided, `value` is non-nullable at the type level.
 * - If `weak: true`, the request is deferred until params are fully defined.
 */

function useAPI<const T extends keyof APIMethods>(api: T): APIHookReturn<T>;
function useAPI<const T extends keyof APIMethods>(
  api: T,
  ...args: OptionsArg<T, WeakAPIHookOptionsWithPlaceholder<T>>
): APIHookReturnWithPlaceholder<T>;
function useAPI<const T extends keyof APIMethods>(
  api: T,
  ...args: OptionsArg<T, WeakAPIHookOptions<T>>
): APIHookReturn<T>;
function useAPI<const T extends keyof APIMethods>(
  api: T,
  ...args: OptionsArg<T, APIHookBaseOptionsWithPlaceholder<T>>
): APIHookReturnWithPlaceholder<T>;
function useAPI<const T extends keyof APIMethods>(
  api: T,
  ...args: OptionsArg<T, APIHookBaseOptions<T>>
): APIHookReturn<T>;
function useAPI<const T extends keyof APIMethods>(
  api: T,
  ...args: [options?: APIHookOptions<T>]
) {
  const resolvedOptions = (args[0] ?? {}) as APIHookOptions<T>;
  const { weak, skip, ...requestParams } = resolvedOptions;
  const paramsKey = getParamsKey(requestParams);
  const sessionCacheKey = APISessionCache.buildSessionCacheKey(
    api,
    requestParams,
  );
  const placeholder =
    'placeholder' in resolvedOptions ? resolvedOptions.placeholder : null;

  const [instanceId] = useState(DataPreserve.allocatePreserveInstanceId);
  const [preservedOnMount] = useState(() =>
    DataPreserve.consumePreserved(api, paramsKey),
  );
  const [sessionCachedOnMount] = useState(() => {
    const entry = APISessionCache.getSessionCacheEntry(sessionCacheKey);
    if (entry) {
      APISessionCache.logSessionCache('useAPI mount cache hit', {
        api,
        key: sessionCacheKey,
      });
    }
    return entry;
  });
  // eslint-disable-next-line no-restricted-syntax -- Mount-only skip flag; must not re-run when preserved state is consumed
  const skipInitialFetchForMountRef = useRef(preservedOnMount !== null);
  // eslint-disable-next-line no-restricted-syntax -- Params key at mount for pairing with skip flag above
  const paramsKeyOnMountRef = useRef(paramsKey);

  const [data, setData] = useState<APIResult<T>>(() =>
    buildInitialApiResult({
      preservedOnMount,
      sessionCachedOnMount,
      sessionCacheKey,
      weak,
      skip,
      requestParams,
      placeholder,
    }),
  );

  useRegisterFetchedData({ instanceId, api, paramsKey, snapshot: data });

  // eslint-disable-next-line no-restricted-syntax -- Latest request params for async fetch without effect dependency churn
  const requestParamsRef = useRef(requestParams);
  useLayoutEffect(() => {
    requestParamsRef.current = requestParams;
  });

  // eslint-disable-next-line no-restricted-syntax -- Skip param-change reset on first mount; initial state already set
  const isInitialParamsKeyRef = useRef(true);
  useLayoutEffect(() => {
    if (isInitialParamsKeyRef.current) {
      isInitialParamsKeyRef.current = false;
      return;
    }

    if (weak && hasUndefinedParams(requestParams)) {
      setData({
        value: (placeholder ?? null) as APIValue<T>,
        status: APIStatus.idle,
      });
      return;
    }

    const cachedEntry = APISessionCache.getSessionCacheEntry(sessionCacheKey);
    if (cachedEntry) {
      setData({
        value: cachedEntry.value as APIValue<T>,
        status: cachedEntry.status,
      });
      return;
    }

    setData({
      value: (placeholder ?? null) as APIValue<T>,
      status: APIStatus.loading,
    });
  }, [api, paramsKey, placeholder, sessionCacheKey, weak, requestParams]);

  // eslint-disable-next-line no-restricted-syntax -- Latest refresh runner so in-flight work can call the current closure
  const runLatestRef = useRef<
    ((options?: { showLoading?: boolean }) => Promise<void>) | undefined
  >(undefined);

  useEffect(() => {
    const skipInitialFetch =
      skipInitialFetchForMountRef.current &&
      paramsKey === paramsKeyOnMountRef.current;

    const run = createFetchRun({
      api,
      weak,
      skip,
      placeholder,
      getRequestParams: () => requestParamsRef.current,
      setData,
    });

    runLatestRef.current = run;

    const startFetch = () => {
      void run();
    };

    if (skipInitialFetch) {
      if (DataPreserve.shouldSuppressMountRefetch()) {
        const frameId = requestAnimationFrame(startFetch);
        return () => cancelAnimationFrame(frameId);
      }
      startFetch();
      return;
    }

    startFetch();
  }, [api, paramsKey, placeholder, skip, weak]);

  return {
    value: data.value,
    status: data.status,
    revalidate: () => {
      const run = runLatestRef.current;
      if (run) {
        APISessionCache.logSessionCache('useAPI revalidate', {
          api,
          key: sessionCacheKey,
        });
        return run();
      }
      return Promise.resolve();
    },
    refresh: () => {
      const run = runLatestRef.current;
      if (run) {
        APISessionCache.logSessionCache('useAPI refresh (loading)', {
          api,
          key: sessionCacheKey,
        });
        return run({ showLoading: true });
      }
      return Promise.resolve();
    },
  };
}

export default useAPI;
