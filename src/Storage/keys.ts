import type { Refs } from '@src/refs';

const StorageKeys = {
  themeMode: 'themeMode',
  authToken: 'auth_token',
} as const;

type StorageValues = {
  [StorageKeys.themeMode]: Refs['theme'];
  [StorageKeys.authToken]: string;
};

export type { StorageValues };
export default StorageKeys;
