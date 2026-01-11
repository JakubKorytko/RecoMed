import { getGroup, getLeaf } from '@src/utils/leafs';
import en from './en';
import pl from './pl';
import type { GroupPath } from '@src/utils/leafs/types';
import type {
  Content,
  ContentRecordType,
  Language,
  ContentMethodParams,
  ContentPath,
  LanguageValue,
} from '@src/content/types';

/**
 * When adding a new language, remember to also add:
 * - meta object to the meta.ts file
 * - time object to the time.ts file
 * - new language value to the values.ts file
 */

const content = { en, pl } as const satisfies ContentRecordType;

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

export { getContent, getGroupContent, content };
