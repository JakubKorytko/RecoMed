import type { EmptyObject } from 'type-fest';
import type { RouteParams } from '@api/types/internal.types';

type BoundApiMap = Record<string, unknown>;
type RequestMethod = 'POST' | 'PATCH' | 'DELETE';
type TransformType<T extends object, R> = (data: T | null) => R | null;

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
  BoundApiMap,
  RequestMethod,
  TransformType,
  PostParamsType,
  PostType,
};
