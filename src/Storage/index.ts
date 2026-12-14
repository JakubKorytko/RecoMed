import { isDemo } from '@src/utils/featureFlags';
import StorageKeys from './keys';
import type { StorageValues } from './keys';

// This module is async to maintain a consistent API with the native version, even though localStorage is synchronous.
// This allows for easier code sharing between web and native platforms.
/* eslint-disable @typescript-eslint/require-await */

/** In the demo each window signs in on its own, so two users can share a sandbox. */
const storeFor = (key: keyof StorageValues) =>
  isDemo() && key === StorageKeys.authToken ? sessionStorage : localStorage;

const getItem = async <K extends keyof StorageValues>(
  key: K,
): Promise<StorageValues[K] | null> => {
  try {
    if (typeof localStorage !== 'undefined') {
      const item = storeFor(key).getItem(key);
      return item as StorageValues[K] | null;
    }
    return null;
  } catch (error) {
    console.warn('Error reading from storage:', error);
    return null;
  }
};

const setItem = async <K extends keyof StorageValues>(
  key: K,
  value: StorageValues[K],
): Promise<void> => {
  try {
    if (typeof localStorage !== 'undefined') {
      storeFor(key).setItem(key, value);
    }
  } catch (error) {
    console.warn('Error writing to storage:', error);
  }
};

const removeItem = async <K extends keyof StorageValues>(
  key: K,
): Promise<void> => {
  try {
    if (typeof localStorage !== 'undefined') {
      storeFor(key).removeItem(key);
    }
  } catch (error) {
    console.warn('Error removing from storage:', error);
  }
};

export default { getItem, setItem, removeItem, keys: StorageKeys };
export type { StorageValues };
