import type { EmptyObject } from 'type-fest';
import type { APIMethods, WithUndefined } from './internal.types';
import type { APIStatusValue } from '@api/APIStatus';
import type { APIParams, APIValue } from './apiTypes';

type APIHookBaseOptions<T extends keyof APIMethods> = APIParams<T> & {
  weak?: false | undefined;
  skip?: boolean;
};

type APIHookBaseOptionsWithPlaceholder<T extends keyof APIMethods> =
  APIHookBaseOptions<T> & {
    // eslint-disable-next-line no-restricted-syntax -- Placeholder must match API success payload for arbitrary `T`.
    placeholder: NonNullable<Awaited<ReturnType<APIMethods[T]>>>;
  };

type WeakAPIHookOptions<T extends keyof APIMethods> = WithUndefined<
  APIParams<T>
> & {
  weak: true;
  skip?: boolean;
};

type WeakAPIHookOptionsWithPlaceholder<T extends keyof APIMethods> =
  WeakAPIHookOptions<T> & {
    // eslint-disable-next-line no-restricted-syntax -- Placeholder must match API success payload for arbitrary `T`.
    placeholder: NonNullable<Awaited<ReturnType<APIMethods[T]>>>;
  };

type APIHookReturn<T extends keyof APIMethods> = {
  value: APIValue<T>;
  status: APIStatusValue;
  revalidate: () => Promise<void>;
  refresh: () => Promise<void>;
};

type APIHookReturnWithPlaceholder<T extends keyof APIMethods> = {
  value: NonNullable<APIValue<T>>;
  status: APIStatusValue;
  revalidate: () => Promise<void>;
  refresh: () => Promise<void>;
};

type APIHookOptions<T extends keyof APIMethods> =
  | WeakAPIHookOptionsWithPlaceholder<T>
  | WeakAPIHookOptions<T>
  | APIHookBaseOptionsWithPlaceholder<T>
  | APIHookBaseOptions<T>;

type OptionsArg<T extends keyof APIMethods, O> =
  EmptyObject extends APIParams<T> ? [options?: O] : [options: O];

export type {
  APIHookBaseOptions,
  APIHookBaseOptionsWithPlaceholder,
  APIHookOptions,
  APIHookReturn,
  APIHookReturnWithPlaceholder,
  OptionsArg,
  WeakAPIHookOptions,
  WeakAPIHookOptionsWithPlaceholder,
};
