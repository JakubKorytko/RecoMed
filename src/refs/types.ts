import type ref from '@src/refs';
import type { ValueOf } from 'type-fest';

type RefLeaf = { readonly [key: string]: string };
type NestedRef = { readonly [key: string]: RefType };

type RefType = RefLeaf | NestedRef;

type MapRef<T> = T extends RefLeaf
  ? ValueOf<T>
  : { readonly [K in keyof T]: MapRef<T[K]> };

type RefMap<T extends object> = { readonly [K in keyof T]: MapRef<T[K]> };

type Refs = RefMap<typeof ref>;

export type { RefMap, RefType, Refs };
