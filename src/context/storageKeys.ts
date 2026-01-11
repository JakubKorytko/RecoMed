import type { Refs } from '@src/refs';

const StorageKeys = {
  themeMode: 'themeMode',
} as const;

type StorageValues = {
  [StorageKeys.themeMode]: Refs['theme'];
};

export default StorageKeys;
export type { StorageValues };
