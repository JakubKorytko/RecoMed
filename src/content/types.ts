import type { Get, Paths, Simplify } from 'type-fest';
import type { content } from '@src/content/index';
import type en from '@src/content/en';
import type { GroupPath, LeafPath, LeafValue } from '@src/utils/leafs/types';

type LanguageMethod<P extends unknown[] = never[]> = (...args: P) => string;

type MetaType = {
  locale: Intl.LocalesArgument;
};

type MetaRecordType = Record<Language, MetaType>;

type LanguageValue = string | LanguageMethod;

type EnglishType = {
  [key: string]: LanguageValue | EnglishType;
};

type Content = typeof content;

type Language = keyof Content;

type LiteralToPrimitive<T extends EnglishType | LanguageValue> = Simplify<{
  [K in keyof T]: T[K] extends (...args: infer P) => string
    ? LanguageMethod<P>
    : T[K] extends EnglishType
      ? LiteralToPrimitive<T[K]>
      : string;
}>;

type ContentPrimitiveType = LiteralToPrimitive<typeof en>;

type ContentRecordType = Record<string, ContentPrimitiveType>;

type EnglishContentPath = LeafPath<Content['en']>;

type EnglishGroupPath = GroupPath<Content['en']>;

type ContentPrimitiveValue<T extends Paths<ContentPrimitiveType>> = Get<
  ContentPrimitiveType,
  T
>;

type ContentPath<T extends Language = 'en'> = Extract<
  LeafPath<Content[T]>,
  EnglishContentPath
>;

type ContentGroupPath<T extends Language = 'en'> = Extract<
  GroupPath<Content[T]>,
  EnglishGroupPath
>;

type ContentMethodParams<T extends ContentPath> =
  LeafValue<Content['en'], T> extends (...args: infer P) => string
    ? P
    : never[];

type ContentFunction = <T extends ContentPath>(
  path: T,
  ...args: ContentMethodParams<T>
) => string;

export type {
  EnglishType,
  ContentPrimitiveType,
  Language,
  ContentRecordType,
  Content,
  ContentPrimitiveValue,
  LanguageValue,
  ContentPath,
  ContentMethodParams,
  ContentGroupPath,
  ContentFunction,
  MetaType,
  MetaRecordType,
};
