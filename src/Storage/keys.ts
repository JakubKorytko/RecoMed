import type { Refs } from '@src/refs';

const StorageKeys = {
  themeMode: 'themeMode',
  language: 'language',
  authToken: 'auth_token',
  caseDraft: 'case_draft',
} as const;

type StorageValues = {
  [StorageKeys.themeMode]: Refs['theme'];
  [StorageKeys.language]: Refs['language'];
  [StorageKeys.authToken]: string;
  [StorageKeys.caseDraft]: string;
};

export type { StorageValues };
export default StorageKeys;
