import type { APIMethods } from './internal.types';
import type { APIStatusValue } from './status';

type APIValue<T extends keyof APIMethods> = Awaited<ReturnType<APIMethods[T]>>;

type APIResult<T extends keyof APIMethods> = {
  value: APIValue<T>;
  status: APIStatusValue;
  error?: unknown;
};

type APIParams<T extends keyof APIMethods> = Parameters<APIMethods[T]>[0];

export type { APIValue, APIResult, APIParams };
