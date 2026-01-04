import type { Simplify, UnionToIntersection, ValueOf } from "type-fest";
import type availableAPIs from "./availableAPIs";

type MethodName = `$${string}`;
type InternalName = `_${string}`;

type API = {
  [key: MethodName]: (...args: never[]) => Promise<unknown>;
  [key: InternalName]: unknown;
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

type WithUndefined<T extends readonly unknown[]> = {
  [K in keyof T]: T[K] | undefined;
};

export type { API, APIs, AvailableAPIs, APIMethods, WithUndefined };
