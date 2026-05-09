import type { Join } from 'type-fest';

const skip = '@skip' as const;
type Skip = typeof skip;

const squash = <T extends readonly string[]>(...list: T) => {
  return list.filter((item) => item !== skip).join('\n') as Join<
    RemoveSkip<T>,
    '\u{A}'
  >;
};

type RemoveSkip<T extends readonly unknown[]> = T extends readonly [
  infer F,
  ...infer R,
]
  ? F extends Skip
    ? RemoveSkip<R>
    : readonly [F, ...RemoveSkip<R>]
  : readonly [];

const merge = <T extends readonly string[]>(...list: T) => {
  return list.filter((item) => item !== skip).join(' ') as Join<
    RemoveSkip<T>,
    '\u{20}'
  >;
};

function guard<T extends string>(text: T, conditional: boolean) {
  if (conditional) return text;
  return skip;
}

function ifElse<T extends string, R extends string>(
  text: T,
  secondText: R,
  conditional: boolean,
) {
  if (conditional) return text;
  return secondText;
}

squash._ = '' as const;
squash.guard = guard;
merge.guard = guard;
squash.ifElse = ifElse;
merge.ifElse = ifElse;

export { squash, merge };
