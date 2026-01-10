import type { Join } from 'type-fest';

const squash = <T extends readonly string[]>(...list: T): Join<T, '\n'> => {
  return list.join('\n') as Join<T, '\n'>;
};

const merge = <T extends readonly string[]>(...list: T): Join<T, ' '> => {
  return list.join(' ') as Join<T, ' '>;
};

squash._ = '' as const;

export { squash, merge };
