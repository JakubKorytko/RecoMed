import { getGroup, getLeaf } from '@src/utils/leafs';
import en, { meta as enMeta } from './en';
import pl, { meta as plMeta } from './pl';
import type { GroupPath } from '@src/utils/leafs/types';
import type {
  Content,
  ContentRecordType,
  Language,
  ContentMethodParams,
  ContentPath,
  LanguageValue,
  MetaRecordType,
} from '@src/content/types';

const content = { en, pl } as const satisfies ContentRecordType;

const meta = { en: enMeta, pl: plMeta } as const satisfies MetaRecordType;

const getContent = <T extends Language, P extends ContentPath<T>>(
  language: T,
  path: P,
  ...args: ContentMethodParams<P>
) => {
  const value = getLeaf<Content[T], P>(
    content[language],
    path,
  ) as LanguageValue;

  return typeof value === 'function' ? value(...(args as never[])) : value;
};

const getGroupContent = <T extends Language, P extends GroupPath<Content[T]>>(
  language: T,
  path: P,
) => {
  return getGroup<Content[T], P>(content[language], path);
};

const getMeta = <T extends Language>(language: T) => {
  return meta[language];
};

export { getContent, getGroupContent, content, getMeta };
