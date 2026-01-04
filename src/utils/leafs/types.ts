import type { Get, UnknownRecord } from "type-fest";

type LeafPath<T> = T extends UnknownRecord
  ? {
      [K in keyof T & (string | number)]: T[K] extends UnknownRecord
        ? `${K}.${LeafPath<T[K]>}`
        : `${K}`;
    }[keyof T & (string | number)]
  : never;

type LeafValue<O extends object, P extends LeafPath<O>> = Get<O, P>;

export type { LeafPath, LeafValue };
