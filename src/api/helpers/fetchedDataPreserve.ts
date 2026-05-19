import APIStatus from '@api/APIStatus';
import type {
  APIMethods,
  RegistryEntry,
  PreservedEntry,
  KeepFetchedDataOption,
} from '@api/types/internal.types';

const getFetchedDataCacheKey = (
  api: keyof APIMethods,
  paramsKey: string,
): string => `${api}:${paramsKey}`;

let nextInstanceId = 0;

const allocatePreserveInstanceId = (): number => {
  nextInstanceId += 1;
  return nextInstanceId;
};

const registry = new Map<number, RegistryEntry>();
/** Last successful snapshot per cache key, kept when a hook unmounts (e.g. tab behind a drawer). */
const detachedRegistry = new Map<string, RegistryEntry>();

let pendingPreserve: Map<string, PreservedEntry> | null = null;
let suppressEnteringAnimationFromPreserve = false;
let suppressMountRefetch = false;
let cleanupFrameId: number | null = null;

const cancelScheduledCleanup = () => {
  if (cleanupFrameId !== null) {
    cancelAnimationFrame(cleanupFrameId);
    cleanupFrameId = null;
  }
};

const schedulePostNavigationCleanup = () => {
  cancelScheduledCleanup();
  cleanupFrameId = requestAnimationFrame(() => {
    cleanupFrameId = null;
    pendingPreserve = null;
    suppressEnteringAnimationFromPreserve = false;
    suppressMountRefetch = false;
  });
};

const addEntryToSnapshot = (
  snapshot: Map<string, PreservedEntry>,
  entry: RegistryEntry,
  option: KeepFetchedDataOption,
): void => {
  if (!shouldIncludeInSnapshot(entry, option)) {
    return;
  }
  const key = getFetchedDataCacheKey(entry.api, entry.paramsKey);
  snapshot.set(key, { value: entry.value, status: entry.status });
};

const registerFetchedData = (
  instanceId: number,
  entry: RegistryEntry,
): void => {
  registry.set(instanceId, entry);
  detachedRegistry.delete(getFetchedDataCacheKey(entry.api, entry.paramsKey));
};

const unregisterFetchedData = (instanceId: number): void => {
  const entry = registry.get(instanceId);
  if (entry?.status === APIStatus.success) {
    detachedRegistry.set(
      getFetchedDataCacheKey(entry.api, entry.paramsKey),
      entry,
    );
  }
  registry.delete(instanceId);
};

const shouldIncludeInSnapshot = (
  entry: RegistryEntry,
  option: KeepFetchedDataOption,
): boolean => {
  if (entry.status !== APIStatus.success) {
    return false;
  }
  if (option === true) {
    return true;
  }
  return option.includes(entry.api);
};

const schedulePreserve = (option: KeepFetchedDataOption): void => {
  cancelScheduledCleanup();

  const snapshot = new Map<string, PreservedEntry>();

  for (const entry of detachedRegistry.values()) {
    addEntryToSnapshot(snapshot, entry, option);
  }
  for (const entry of registry.values()) {
    addEntryToSnapshot(snapshot, entry, option);
  }

  const hasSnapshot = snapshot.size > 0;
  pendingPreserve = hasSnapshot ? snapshot : null;
  suppressEnteringAnimationFromPreserve = hasSnapshot;
  suppressMountRefetch = hasSnapshot;

  if (snapshot.size > 0) {
    schedulePostNavigationCleanup();
  }
};

const clearPendingPreserve = (): void => {
  cancelScheduledCleanup();
  pendingPreserve = null;
  suppressEnteringAnimationFromPreserve = false;
  suppressMountRefetch = false;
  detachedRegistry.clear();
};

const consumePreserved = (
  api: keyof APIMethods,
  paramsKey: string,
): PreservedEntry | null => {
  if (!pendingPreserve) {
    return null;
  }

  const key = getFetchedDataCacheKey(api, paramsKey);
  const entry = pendingPreserve.get(key);
  if (!entry) {
    return null;
  }

  return entry;
};

const shouldSuppressEnteringAnimation = (): boolean =>
  suppressEnteringAnimationFromPreserve;

const shouldSuppressMountRefetch = (): boolean => suppressMountRefetch;

const DataPreserve = {
  allocatePreserveInstanceId,
  clearPendingPreserve,
  consumePreserved,
  getFetchedDataCacheKey,
  registerFetchedData,
  schedulePreserve,
  shouldSuppressEnteringAnimation,
  shouldSuppressMountRefetch,
  unregisterFetchedData,
};

export default DataPreserve;
