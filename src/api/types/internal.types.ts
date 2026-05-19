import type {
  CamelCase,
  Replace,
  Simplify,
  SnakeCase,
  Split,
  TupleToUnion,
  UnionToIntersection,
  ValueOf,
} from 'type-fest';
import type availableAPIs from '@api/endpoints';
import type { APIStatusValue } from '@api/APIStatus';

type Middleware = 'AuthMiddleware';

type MethodName = `$${string}`;
type InternalName = `_${string}`;
type OptionsName = `opt${MethodName}`;

type APIEndpointOptions = RequestInit & {
  middlewares?: Middleware[];
};

type API = {
  [key: MethodName]: (args: never) => Promise<unknown>;
  [key: InternalName]: unknown;
  [key: OptionsName]: APIEndpointOptions;
};

type APIs = Record<string, API>;

type AvailableAPIs = typeof availableAPIs;

type APIMethodNames<T extends keyof AvailableAPIs> = Extract<
  keyof AvailableAPIs[T],
  MethodName
>;

type APIMethods = Simplify<
  UnionToIntersection<
    ValueOf<{
      [key in keyof AvailableAPIs]: {
        [method in APIMethodNames<key> as `${key}${method}`]: AvailableAPIs[key][method];
      };
    }>
  >
>;

type WithUndefined<T extends Record<string, unknown>> = {
  [K in keyof T]: T[K] | undefined;
};

type DjangoValue<T> =
  T extends Record<string, unknown>
    ? {
        [key in keyof T as SnakeCase<key>]: DjangoValue<T[key]>;
      }
    : T;

type DjangoOriginalValue<T> =
  T extends Record<string, unknown>
    ? {
        [key in keyof T as CamelCase<key>]: DjangoOriginalValue<T[key]>;
      }
    : T;

type PaginatedResponse<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

type _ExtractParams<T extends string> = Split<T, '/'>;

type _SplitQuery<T extends string> = Split<
  T,
  `?${string}=`,
  { strictLiteralChecks: false }
>;

type _RoutePartsToTuple<T extends string[]> =
  | TupleToUnion<_ExtractParams<T[0]>>
  | TupleToUnion<Split<T[1], `&${string}=`, { strictLiteralChecks: false }>>;

type _ExtractVariables<T extends string> = Replace<
  Extract<T, `:${string}`>,
  ':',
  ''
>;

type RouteParams<T extends `/${string}`> = {
  [key in _ExtractVariables<_RoutePartsToTuple<_SplitQuery<T>>>]: string;
};

type KeepFetchedDataOption = true | (keyof APIMethods)[];

type RegistryEntry = {
  api: keyof APIMethods;
  paramsKey: string;
  value: unknown;
  status: APIStatusValue;
};

type PreservedEntry = {
  value: unknown;
  status: APIStatusValue;
};

type FetchedDataRegistration = {
  instanceId: number;
  api: keyof APIMethods;
  paramsKey: string;
  snapshot: {
    value: unknown;
    status: APIStatusValue;
  };
};

export type {
  API,
  APIs,
  AvailableAPIs,
  APIMethods,
  WithUndefined,
  DjangoValue,
  DjangoOriginalValue,
  PaginatedResponse,
  RouteParams,
  Middleware,
  APIEndpointOptions,
  KeepFetchedDataOption,
  RegistryEntry,
  PreservedEntry,
  FetchedDataRegistration,
};
