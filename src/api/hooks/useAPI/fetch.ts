import APISessionCache from '@api/cache';
import callAPI from '@api/callAPI';
import mapStatusForError from '@api/helpers/mapStatusForError';
import APIStatus from '@api/APIStatus';
import { hasUndefinedParams } from './helpers';
import type { Dispatch, SetStateAction } from 'react';
import type { APIMethods } from '@api/types/internal.types';
import type { APIResult, APIValue } from '@api/types/apiTypes';

type FetchRunOptions = { showLoading?: boolean };

type CreateFetchRunArgs<T extends keyof APIMethods> = {
  api: T;
  weak: boolean | undefined;
  skip: boolean | undefined;
  placeholder: unknown;
  getRequestParams: () => object;
  setData: Dispatch<SetStateAction<APIResult<T>>>;
};

const createFetchRun = <const T extends keyof APIMethods>({
  api,
  weak,
  skip,
  placeholder,
  getRequestParams,
  setData,
}: CreateFetchRunArgs<T>) => {
  return async (options?: FetchRunOptions) => {
    if (skip) {
      setData({
        value: (placeholder ?? null) as APIValue<T>,
        status: APIStatus.idle,
      });
      return;
    }

    const currentParams = getRequestParams();
    const currentSessionCacheKey = APISessionCache.buildSessionCacheKey(
      api,
      currentParams,
    );

    if (weak && hasUndefinedParams(currentParams)) {
      setData({
        value: (placeholder ?? null) as APIValue<T>,
        status: APIStatus.idle,
      });
      return;
    }

    const cachedEntry = APISessionCache.getSessionCacheEntry(
      currentSessionCacheKey,
    );
    const hadCache = cachedEntry !== null;

    APISessionCache.logSessionCache('useAPI fetch', {
      api,
      key: currentSessionCacheKey,
      hadCache,
      showLoading: Boolean(options?.showLoading),
    });

    if (options?.showLoading) {
      setData((prev) => ({
        value: prev.value,
        status: APIStatus.loading,
      }));
    } else if (!hadCache) {
      setData((prev) => {
        if (prev.status === APIStatus.success) {
          return prev;
        }
        return {
          value: prev.value,
          status: APIStatus.loading,
        };
      });
    }

    const result = await callAPI(
      api,
      currentParams as Parameters<APIMethods[T]>[0],
    );
    const status = mapStatusForError(api, result);

    if (status !== APIStatus.success) {
      if (cachedEntry) {
        setData({
          value: cachedEntry.value as APIValue<T>,
          status: cachedEntry.status,
        });
        return;
      }

      setData({
        value: (placeholder ?? result.value) as APIValue<T>,
        status,
      });
      return;
    }

    if (
      hadCache &&
      !options?.showLoading &&
      cachedEntry.fingerprint === APISessionCache.fingerprintValue(result.value)
    ) {
      APISessionCache.logSessionCache('useAPI unchanged', {
        api,
        key: currentSessionCacheKey,
        fingerprint: cachedEntry.fingerprint,
      });
      return;
    }

    APISessionCache.logSessionCache('useAPI update', {
      api,
      key: currentSessionCacheKey,
    });
    setData({
      value: result.value,
      status,
    });
  };
};

export { createFetchRun };
export type { FetchRunOptions };
