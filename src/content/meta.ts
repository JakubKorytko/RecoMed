import enMeta from '@src/content/en/meta';
import plMeta from '@src/content/pl/meta';
import type {
  Locale,
  LocaleToLanguage,
  MetaRecordType,
} from '@src/content/meta.types';
import type { Language } from '@src/content/types';
import type { Entries } from 'type-fest';

const meta = { en: enMeta, pl: plMeta } as const satisfies MetaRecordType;

const getMeta = <T extends Language>(language: T) => {
  return meta[language];
};

const getLanguageByLocale = <T extends Locale>(locale: T) => {
  const entries = Object.entries(meta) as Entries<typeof meta>;
  const language = entries.find(([_, meta]) => meta.locale === locale)?.[0] as
    | LocaleToLanguage<T>
    | undefined;
  if (!language) {
    throw new Error(`Locale ${locale} not found`);
  }
  return language;
};

export { meta, getMeta, getLanguageByLocale };
