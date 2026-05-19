import APIOptions from '@api/APIOptions';
import type { KeyAsString, Simplify } from 'type-fest';
import type { ApiOptionsMap } from './types/APIWrappers.types';

type OptKeys<T extends Record<string, unknown>> = Record<
  `opt${KeyAsString<T>}`,
  typeof APIOptions.AuthGuard
>;

function Auth<T extends Record<string, unknown>>(
  api: T,
): Simplify<T & OptKeys<T>> {
  const apiOpts: ApiOptionsMap = {};
  const optKeys = Object.keys(api)
    .filter((name) => name.startsWith('$'))
    .map((name) => `opt${name}`);

  for (const optKey of optKeys) {
    apiOpts[optKey] = APIOptions.AuthGuard;
  }

  return {
    ...api,
    ...apiOpts,
  };
}

// eslint-disable-next-line import/prefer-default-export
export { Auth };
