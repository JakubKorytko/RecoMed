import * as SecureStore from 'expo-secure-store';
import StorageKeys from './keys';
import type { StorageValues } from './keys';

const getItem = async <K extends keyof StorageValues>(
  key: K,
): Promise<StorageValues[K] | null> => {
  try {
    const item = await SecureStore.getItemAsync(key);
    return item as StorageValues[K] | null;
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
    await SecureStore.setItemAsync(key, value as string);
  } catch (error) {
    console.error('Error writing to secure storage:', error);
  }
};

const removeItem = async <K extends keyof StorageValues>(
  key: K,
): Promise<void> => {
  try {
    await SecureStore.deleteItemAsync(key);
  } catch (error) {
    console.warn('Error removing from storage:', error);
  }
};

export default { getItem, setItem, removeItem, keys: StorageKeys };
export type { StorageValues };
