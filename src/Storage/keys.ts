import type { Refs } from '@src/refs';

const StorageKeys = {
  themeMode: 'themeMode',
  language: 'language',
  authToken: 'auth_token',
  caseDraft: 'case_draft',
  demoSandbox: 'demo_sandbox',
  demoAccepted: 'demo_accepted',
  pendingCreates: 'pending_creates',
} as const;

type StorageValues = {
  [StorageKeys.themeMode]: Refs['theme'];
  [StorageKeys.language]: Refs['language'];
  [StorageKeys.authToken]: string;
  [StorageKeys.caseDraft]: string;
  [StorageKeys.demoSandbox]: string;
  [StorageKeys.demoAccepted]: string;
  [StorageKeys.pendingCreates]: string;
};

export type { StorageValues };
export default StorageKeys;
