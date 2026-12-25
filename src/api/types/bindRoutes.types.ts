import type { EmptyObject } from 'type-fest';
import type { RouteParams } from '@api/types/internal.types';

type RequestOptions = RequestInit & { timeoutMs?: number };
type BoundApiMap = Record<string, unknown>;
type RequestMethod = 'POST' | 'PATCH' | 'DELETE';
type TransformType<T extends object, R> = (data: T | null) => R | null;

/** What an endpoint sets for every call to it. */
type BindOptions<T extends object, R> = RequestOptions & {
  transform?: TransformType<T, R>;
};

type PostParamsType<T extends `/${string}`> =
  RouteParams<T> extends EmptyObject
    ? { params?: undefined }
    : { params: RouteParams<T> };

type PostType<
  T extends `/${string}`,
  B extends object | FormData | undefined,
> = PostParamsType<T> &
  (B extends EmptyObject ? { body?: undefined } : { body: B });

export type {
  BindOptions,
  BoundApiMap,
  RequestMethod,
  RequestOptions,
  TransformType,
  PostParamsType,
  PostType,
};
