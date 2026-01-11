import type { Language } from '@src/content/types';
import type { meta } from '@src/content/meta';

type MetaType = {
  locale: Intl.LocalesArgument;
};

type MetaRecordType = Record<Language, MetaType>;

type Meta = typeof meta;

type LocalesToLanguages = {
  readonly [key in keyof Meta as Meta[key]['locale']]: key;
};

type Locale = keyof LocalesToLanguages;

type LocaleToLanguage<T extends Locale> = LocalesToLanguages[T];

export type {
  MetaType,
  MetaRecordType,
  LocalesToLanguages,
  Locale,
  LocaleToLanguage,
};
