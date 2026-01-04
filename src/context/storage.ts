import type { StorageValues } from "@src/context/storageKeys";

declare global {
  var __RecoStorage: Partial<StorageValues>;
}

// Simple storage that works without AsyncStorage
const storage = {
  getItem: <T extends keyof StorageValues>(key: T): StorageValues[T] | null => {
    try {
      if (typeof global !== "undefined" && global.__RecoStorage) {
        return global.__RecoStorage[key] || null;
      }
      return null;
    } catch {
      return null;
    }
  },
  setItem: <T extends keyof StorageValues>(
    key: T,
    value: StorageValues[T],
  ): void => {
    try {
      if (typeof global !== "undefined") {
        if (!global.__RecoStorage) {
          global.__RecoStorage = {};
        }
        global.__RecoStorage[key] = value;
      }
    } catch {
      // Ignore storage errors
    }
  },
};

export default storage;
