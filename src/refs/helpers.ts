import type { Simplify } from 'type-fest';

type TupleToObjectWithKeys<T extends string[]> = {
  readonly [K in T[number]]: K;
};

const ref = <const T extends string[]>(...refs: T) => {
  return refs.reduce((acc, ref) => ({ ...acc, [ref]: ref }), {}) as Simplify<
    TupleToObjectWithKeys<T>
  >;
};

export { ref };
