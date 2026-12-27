import isDeployedEnvironment from '@src/utils/deployment';

/** How long to reuse a settled result for identical in-flight keys. */
const CALL_API_DEDUP_WINDOW_MS = 500;

type DedupeEntry = {
  promise: Promise<unknown>;
  clearTimer: NodeJS.Timeout | null;
  isRead: boolean;
};

const dedupeCache = new Map<string, DedupeEntry>();

const stableSerialize = (value: unknown) => {
  try {
    return JSON.stringify(value, (_key: string, nested: unknown) =>
      nested === undefined ? null : nested,
    );
  } catch {
    return String(value);
  }
};

const buildCallAPIKey = (api: string, params: unknown, options: RequestInit) =>
  `${api}:${stableSerialize({ params, options })}`;

const scheduleCacheEviction = (key: string, promise: Promise<unknown>) => {
  const entry = dedupeCache.get(key);
  if (!entry || entry.promise !== promise) {
    return;
  }

  if (entry.clearTimer) {
    clearTimeout(entry.clearTimer);
  }

  entry.clearTimer = setTimeout(() => {
    const current = dedupeCache.get(key);
    if (current?.promise === promise) {
      dedupeCache.delete(key);
    }
  }, CALL_API_DEDUP_WINDOW_MS);
};

/** For callers that know the server data changed within the reuse window. */
const forgetDedupedCalls = (api: string) => {
  [...dedupeCache.keys()]
    .filter((key) => key.startsWith(`${api}:`))
    .forEach((key) => dedupeCache.delete(key));
};

/** A read made before a write must not answer the read that follows it. */
const forgetDedupedReads = () => {
  [...dedupeCache]
    .filter(([, entry]) => entry.isRead)
    .forEach(([key]) => dedupeCache.delete(key));
};

const dedupeCallAPI = <T>(
  key: string,
  execute: () => Promise<T>,
  isRead = false,
): Promise<T> => {
  const cached = dedupeCache.get(key);
  if (cached) {
    if (!isDeployedEnvironment()) {
      console.log(`[callAPI] deduped: ${key}`);
    }
    return cached.promise as Promise<T>;
  }

  const promise = execute().finally(() => {
    scheduleCacheEviction(key, promise);
  });

  dedupeCache.set(key, { promise, clearTimer: null, isRead });
  return promise;
};

export {
  buildCallAPIKey,
  CALL_API_DEDUP_WINDOW_MS,
  dedupeCallAPI,
  forgetDedupedCalls,
  forgetDedupedReads,
  stableSerialize,
};
