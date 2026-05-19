import { stableSerialize } from '@api/callAPI/dedupe';
import APIStatus from '@api/APIStatus';
import type { APIStatusValue } from '@api/APIStatus';

type SessionCacheEntry = {
  value: unknown;
  status: typeof APIStatus.success;
  fingerprint: string;
  updatedAt: number;
};

/** Flip to `true` (or call `setSessionCacheDebug(true)`) to log cache reads/writes. */
let sessionCacheDebug = false;
const sessionCache = new Map<string, SessionCacheEntry>();

const logSessionCache = (
  message: string,
  details?: Record<string, unknown>,
) => {
  if (!sessionCacheDebug) {
    return;
  }
  if (details) {
    console.log(`[sessionCache] ${message}`, details);
    return;
  }
  console.log(`[sessionCache] ${message}`);
};

const setSessionCacheDebug = (enabled: boolean): void => {
  sessionCacheDebug = enabled;
};

const fingerprintValue = (value: unknown): string => {
  const serialized = stableSerialize(value);
  let hash = 5381;
  for (let index = 0; index < serialized.length; index += 1) {
    hash = (hash * 33) ^ serialized.charCodeAt(index);
  }
  return (hash >>> 0).toString(36);
};

const buildSessionCacheKey = (api: string, params: unknown): string =>
  `${api}:${stableSerialize(params)}`;

const getSessionCacheEntry = (key: string): SessionCacheEntry | null => {
  const entry = sessionCache.get(key) ?? null;
  logSessionCache(entry ? 'hit' : 'miss', { key });
  return entry;
};

const setSessionCacheEntry = (
  key: string,
  value: unknown,
  status: APIStatusValue = APIStatus.success,
): void => {
  if (status !== APIStatus.success) {
    return;
  }

  const entry: SessionCacheEntry = {
    value,
    status: APIStatus.success,
    fingerprint: fingerprintValue(value),
    updatedAt: Date.now(),
  };
  sessionCache.set(key, entry);

  logSessionCache('set', {
    key,
    fingerprint: entry.fingerprint,
    size: sessionCache.size,
  });
};

const invalidateSessionCache = (api?: string, params?: unknown): void => {
  if (!api) {
    sessionCache.clear();
    return;
  }

  if (params === undefined) {
    const prefix = `${api}:`;
    for (const key of sessionCache.keys()) {
      if (key.startsWith(prefix)) {
        sessionCache.delete(key);
      }
    }
    return;
  }

  sessionCache.delete(buildSessionCacheKey(api, params));
};

const clearSessionCache = (): void => {
  sessionCache.clear();
};

export {
  buildSessionCacheKey,
  clearSessionCache,
  fingerprintValue,
  getSessionCacheEntry,
  invalidateSessionCache,
  logSessionCache,
  setSessionCacheDebug,
  setSessionCacheEntry,
};
