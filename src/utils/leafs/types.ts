import type { Get, Paths, UnknownRecord } from 'type-fest';

type LeafPath<T> = T extends UnknownRecord
  ? {
      [K in keyof T & (string | number)]: T[K] extends UnknownRecord
        ? `${K}.${LeafPath<T[K]>}`
        : `${K}`;
    }[keyof T & (string | number)]
  : never;

type LeafValue<O extends object, P extends LeafPath<O>> = Get<O, P>;

type GroupPath<T> = T extends UnknownRecord
  ? Exclude<Paths<T>, Paths<T, { leavesOnly: true }>>
  : never;

type GroupValue<O extends object, P extends GroupPath<O>> = Get<O, P>;

export type { LeafPath, LeafValue, GroupPath, GroupValue };
