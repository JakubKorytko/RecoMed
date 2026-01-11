import { getLanguageByLocale } from '@src/content/meta';
import { getLeaf } from '@src/utils/leafs';
import enTime from './en/time';
import plTime from './pl/time';
import type {
  Time,
  TimeContentMethodParams,
  TimeContentPath,
} from '@src/content/time.types';
import type { EnglishType, Language, LanguageValue } from '@src/content/types';
import type { Locale, LocaleToLanguage } from '@src/content/meta.types';

// This is necessary to be able to use the time/date formatting in the content files
// !!! Do not call any date/time formatting functions in the time content files

const time = {
  en: enTime,
  pl: plTime,
} as const satisfies EnglishType;

const getTimeContent = <T extends Language, P extends TimeContentPath<T>>(
  language: T,
  path: P,
  ...args: TimeContentMethodParams<P>
) => {
  const value = getLeaf<Time[T], P>(time[language], path) as LanguageValue;

  return typeof value === 'function' ? value(...(args as never[])) : value;
};

const getTimeContentByLocale = <
  T extends Locale,
  P extends TimeContentPath<LocaleToLanguage<T>>,
>(
  locale: T,
  path: P,
  ...args: TimeContentMethodParams<P>
) => {
  const language = getLanguageByLocale(locale);
  return getTimeContent<LocaleToLanguage<T>, P>(language, path, ...args);
};

export { getTimeContent, getTimeContentByLocale, time };
