import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  allocatePreserveInstanceId,
  consumePreserved,
} from './fetchedDataPreserve';
import APIStatus from './status';
import callAPI from './callAPI';
import mapStatusForError from './mapStatusForError';
import useRegisterFetchedData from './useRegisterFetchedData';
import type { EmptyObject } from 'type-fest';
import type { APIMethods, WithUndefined } from './internal.types';
import type { APIStatusValue } from './status';
import type { APIParams, APIResult, APIValue } from './apiTypes';

type APIHookBaseOptions<T extends keyof APIMethods> = APIParams<T> & {
  weak?: false | undefined;
};

type APIHookBaseOptionsWithPlaceholder<T extends keyof APIMethods> =
  APIHookBaseOptions<T> & {
    // eslint-disable-next-line no-restricted-syntax -- Placeholder must match API success payload for arbitrary `T`.
    placeholder: NonNullable<Awaited<ReturnType<APIMethods[T]>>>;
  };

type WeakAPIHookOptions<T extends keyof APIMethods> = WithUndefined<
  APIParams<T>
> & {
  weak: true;
};

type WeakAPIHookOptionsWithPlaceholder<T extends keyof APIMethods> =
  WeakAPIHookOptions<T> & {
    // eslint-disable-next-line no-restricted-syntax -- Placeholder must match API success payload for arbitrary `T`.
    placeholder: NonNullable<Awaited<ReturnType<APIMethods[T]>>>;
  };

const hasUndefinedParams = (params: object) =>
  Object.values(params as Record<string, unknown>).some(
    (param) => param === undefined,
  );

const getParamsKey = (params: object) =>
  JSON.stringify(params, Object.keys(params).sort());

type APIHookReturn<T extends keyof APIMethods> = {
  value: APIValue<T>;
  status: APIStatusValue;
  refresh: () => Promise<void>;
};

type APIHookReturnWithPlaceholder<T extends keyof APIMethods> = {
  value: NonNullable<APIValue<T>>;
  status: APIStatusValue;
  refresh: () => Promise<void>;
};

type APIHookOptions<T extends keyof APIMethods> =
  | WeakAPIHookOptionsWithPlaceholder<T>
  | WeakAPIHookOptions<T>
  | APIHookBaseOptionsWithPlaceholder<T>
  | APIHookBaseOptions<T>;

type OptionsArg<T extends keyof APIMethods, O> =
  EmptyObject extends APIParams<T> ? [options?: O] : [options: O];

/**
 * Hook for API calls with strong inference.
 *
 * Overload rules:
 * - `options` are optional only when the API params are an empty object.
 * - If `placeholder` is provided, `value` is non-nullable at the type level.
 * - If `weak: true`, the request is deferred until params are fully defined.
 *
 * Usage examples:
 * - `useAPI('user$getCurrentUser')`
 * - `useAPI('cases$getCaseById', { caseId })`
 * - `useAPI('feed$getFeed', { placeholder: [] })`
 * - `useAPI('stats$getUserStats', { weak: true, userId })`
 *
 * Return value:
 * - `value`: API result (or placeholder, if provided)
 * - `status`: one of `APIStatus.*`
 * - `refresh`: retry function
 */

// Overload: NO options at all => value may be null
function useAPI<const T extends keyof APIMethods>(api: T): APIHookReturn<T>;
// Overload: weak + placeholder => non-nullable value (when params are not ready yet).
function useAPI<const T extends keyof APIMethods>(
  api: T,
  ...args: OptionsArg<T, WeakAPIHookOptionsWithPlaceholder<T>>
): APIHookReturnWithPlaceholder<T>;
// Overload: weak + no placeholder => value may be null.
function useAPI<const T extends keyof APIMethods>(
  api: T,
  ...args: OptionsArg<T, WeakAPIHookOptions<T>>
): APIHookReturn<T>;
// Overload: strong (non-weak) + placeholder => non-nullable value.
function useAPI<const T extends keyof APIMethods>(
  api: T,
  ...args: OptionsArg<T, APIHookBaseOptionsWithPlaceholder<T>>
): APIHookReturnWithPlaceholder<T>;
// Overload: strong (non-weak) + no placeholder => value may be null.
function useAPI<const T extends keyof APIMethods>(
  api: T,
  ...args: OptionsArg<T, APIHookBaseOptions<T>>
): APIHookReturn<T>;
// Implementation: all overloads funnel here with normalized options.
function useAPI<const T extends keyof APIMethods>(
  api: T,
  ...args: [options?: APIHookOptions<T>]
) {
  // Normalize `options` so implementation logic doesn't branch on undefined.
  const resolvedOptions = (args[0] ?? {}) as APIHookOptions<T>;
  // `weak` controls whether undefined params should block the request.
  const { weak, ...requestParams } = resolvedOptions;
  const paramsKey = getParamsKey(requestParams);
  // `placeholder` makes the value non-nullable at the type level.
  const placeholder =
    'placeholder' in resolvedOptions ? resolvedOptions.placeholder : null;

  const [instanceId] = useState(allocatePreserveInstanceId);

  const [preservedOnMount] = useState(() => consumePreserved(api, paramsKey));
  // eslint-disable-next-line no-restricted-syntax -- Mount-only skip flag; must not re-run when preserved state is consumed
  const skipInitialFetchForMountRef = useRef(preservedOnMount !== null);
  // eslint-disable-next-line no-restricted-syntax -- Params key at mount for pairing with skip flag above
  const paramsKeyOnMountRef = useRef(paramsKey);

  // Initial state:
  // - Restored from navigation preserve => success, no initial fetch.
  // - If weak + missing params, keep status idle and return placeholder/null.
  // - Otherwise start in loading and fire the request in the effect.
  const [data, setData] = useState<APIResult<T>>(() => {
    if (preservedOnMount) {
      return {
        value: preservedOnMount.value as APIValue<T>,
        status: preservedOnMount.status,
      };
    }
    if (weak && hasUndefinedParams(requestParams)) {
      return {
        value: (placeholder ?? null) as APIValue<T>,
        status: APIStatus.idle,
      };
    }
    return {
      value: (placeholder ?? null) as APIValue<T>,
      status: APIStatus.loading,
    };
  });

  useRegisterFetchedData({ instanceId, api, paramsKey, snapshot: data });

  // eslint-disable-next-line no-restricted-syntax -- Latest request params for async fetch without effect dependency churn
  const requestParamsRef = useRef(requestParams);
  useLayoutEffect(() => {
    requestParamsRef.current = requestParams;
  });

  // eslint-disable-next-line no-restricted-syntax -- Latest refresh runner so in-flight work can call the current closure
  const runLatestRef = useRef<(() => Promise<void>) | undefined>(undefined);

  useEffect(() => {
    const skipInitialFetch =
      skipInitialFetchForMountRef.current &&
      paramsKey === paramsKeyOnMountRef.current;

    if (skipInitialFetch) {
      return;
    }

    const run = async () => {
      const currentParams = requestParamsRef.current;

      // In weak mode, do nothing until all params are defined.
      if (weak && hasUndefinedParams(currentParams)) {
        setData({
          value: (placeholder ?? null) as APIValue<T>,
          status: APIStatus.idle,
        });
        return;
      }

      // Mark as loading, then perform the request.
      setData((prev) => ({
        value: prev.value,
        status: APIStatus.loading,
      }));
      const result = await callAPI(
        api,
        currentParams as Parameters<APIMethods[T]>[0],
      );
      // If the request failed, keep the previous placeholder/value fallback.
      const status = mapStatusForError(api, result);
      setData({
        value:
          status === APIStatus.success
            ? result.value
            : ((placeholder ?? result.value ?? null) as APIValue<T>),
        status,
      });
    };

    runLatestRef.current = run;
    void run();
  }, [api, paramsKey, placeholder, weak]);

  return {
    value: data.value,
    status: data.status,
    refresh: () => {
      const run = runLatestRef.current;
      if (run) {
        void run();
      }
    },
  };
}

export default useAPI;
export type { APIHookReturn, APIHookReturnWithPlaceholder };
