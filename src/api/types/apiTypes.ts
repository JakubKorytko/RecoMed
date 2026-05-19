import type { APIMethods } from './internal.types';
import type { APIStatusValue } from '@api/APIStatus';

type APIValue<T extends keyof APIMethods> =
  // eslint-disable-next-line no-restricted-syntax -- Per-route return types are keyed only by generic `T`; no single explicit alias exists.
  Awaited<ReturnType<APIMethods[T]>>;

type APIResult<T extends keyof APIMethods> = {
  value: APIValue<T>;
  status: APIStatusValue;
  error?: unknown;
};

type APIParams<T extends keyof APIMethods> = Parameters<APIMethods[T]>[0];

export type { APIValue, APIResult, APIParams };
