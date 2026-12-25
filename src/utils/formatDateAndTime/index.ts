import enCommon from '@src/content/en/common';
import plCommon from '@src/content/pl/common';
import { formats, options } from './options';
import type { Locale } from '@src/content/meta.types';
import type {
  DateAndTimeFormat,
  DateAndTimeOption,
  DateAndTimeRelativeTime,
  FormatDateStringParams,
} from './types';

const formatDateAndTime = (
  dateString: string | Date | null | undefined,
  formatType: DateAndTimeFormat,
  locale: Locale,
) => {
  if (!dateString) {
    return (locale.startsWith('pl') ? plCommon : enCommon).notAvailable;
  }

  const format = formats[formatType];
  const relativeTime = getRelativeTime(dateString);

  let option: DateAndTimeOption = format.option;
  let time: boolean = 'time' in format && format.time;

  const originalResult = formatDateString({ dateString, option, locale, time });

  if (!('additionalCheck' in format)) {
    return originalResult;
  }

  const additionalCheckResult = format.additionalCheck(relativeTime, locale);
  if (typeof additionalCheckResult === 'string') return additionalCheckResult;
  if (!additionalCheckResult) return originalResult;

  if ('time' in additionalCheckResult) time = !!additionalCheckResult.time;
  if ('option' in additionalCheckResult) option = additionalCheckResult.option;

  return formatDateString({ dateString, option, locale, time });
};

const formatDateString = ({
  dateString,
  option,
  locale,
  time,
}: FormatDateStringParams) => {
  const date = new Date(dateString);
  if (time) return date.toLocaleTimeString(locale, options[option]);
  // Polish needs the genitive month, which Intl only gives next to a day number.
  if (option === 'monthYear' && locale.startsWith('pl')) {
    return date
      .toLocaleDateString(locale, options.monthDayYear)
      .replace(/^\d+\s+/, '');
  }
  return date.toLocaleDateString(locale, options[option]);
};

const startOfLocalDay = (value: Date) =>
  new Date(value.getFullYear(), value.getMonth(), value.getDate()).getTime();

const getRelativeTime = (
  dateString: string | Date,
): DateAndTimeRelativeTime => {
  const now = new Date();
  const date = new Date(dateString);
  const ms = now.getTime() - date.getTime();
  const mins = Math.floor(ms / (1000 * 60));
  const hours = Math.floor(ms / (1000 * 60 * 60));
  const days = Math.floor(
    (startOfLocalDay(now) - startOfLocalDay(date)) / (24 * 60 * 60 * 1000),
  );
  const years = Math.floor(days / 365);

  return {
    mins,
    hours,
    days,
    years,
  };
};

export default formatDateAndTime;
