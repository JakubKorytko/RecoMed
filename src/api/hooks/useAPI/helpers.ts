import { stableSerialize } from '@api/callAPI/dedupe';
import APIStatus from '@api/APIStatus';
import APISessionCache from '@api/cache';
import type { APIMethods, PreservedEntry } from '@api/types/internal.types';
import type { APIResult, APIValue } from '@api/types/apiTypes';

const hasUndefinedParams = (params: object) =>
  Object.values(params as Record<string, unknown>).some(
    (param) => param === undefined,
  );

const getParamsKey = (params: object) => stableSerialize(params);

const buildInitialApiResult = <const T extends keyof APIMethods>({
  preservedOnMount,
  sessionCachedOnMount,
  sessionCacheKey,
  weak,
  skip,
  requestParams,
  placeholder,
}: {
  preservedOnMount: PreservedEntry | null;
  sessionCachedOnMount: {
    value: unknown;
    status: typeof APIStatus.success;
  } | null;
  sessionCacheKey: string;
  weak: boolean | undefined;
  skip: boolean | undefined;
  requestParams: object;
  placeholder: unknown;
}): APIResult<T> => {
  if (skip) {
    return {
      value: (placeholder ?? null) as APIValue<T>,
      status: APIStatus.idle,
    };
  }
  if (preservedOnMount) {
    if (preservedOnMount.status === APIStatus.success) {
      APISessionCache.setSessionCacheEntry(
        sessionCacheKey,
        preservedOnMount.value,
      );
    }
    return {
      value: preservedOnMount.value as APIValue<T>,
      status: preservedOnMount.status,
    };
  }
  if (sessionCachedOnMount) {
    return {
      value: sessionCachedOnMount.value as APIValue<T>,
      status: sessionCachedOnMount.status,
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
};

export { buildInitialApiResult, getParamsKey, hasUndefinedParams };
