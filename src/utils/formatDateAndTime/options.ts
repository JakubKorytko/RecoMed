import { getTimeContentByLocale } from '@src/content/time';
import type {
  DateAndTimeAdditionalCheck,
  DateAndTimeFormats,
  DateAndTimeOptions,
} from './types';

const options = {
  dateAndTime: {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  },
  monthDayYear: {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  },
  monthYear: {
    month: 'long',
    year: 'numeric',
  },
  longMonthDay: {
    month: 'long',
    day: 'numeric',
  },
  time: {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  },
  weekDay: {
    weekday: 'short',
  },
  monthDay: {
    month: 'short',
    day: 'numeric',
  },
} as const satisfies DateAndTimeOptions;

const relativeTimeAdditionalCheck: DateAndTimeAdditionalCheck = (
  { mins, hours, days },
  locale,
) => {
  if (mins < 1) return getTimeContentByLocale(locale, 'justNow');
  if (mins < 60) return getTimeContentByLocale(locale, 'minsAgo', mins);
  if (hours < 24) return getTimeContentByLocale(locale, 'hoursAgo', hours);
  if (days === 1) return getTimeContentByLocale(locale, 'yesterday');
  if (days < 7) return getTimeContentByLocale(locale, 'daysAgo', days);
};

const formats = {
  relativeDateLong: {
    option: 'dateAndTime',
    additionalCheck: relativeTimeAdditionalCheck,
  },
  relativeDate: {
    option: 'monthDay',
    additionalCheck: relativeTimeAdditionalCheck,
  },
  date: {
    option: 'dateAndTime',
  },
  createdAtDate: {
    option: 'monthDayYear',
    additionalCheck: ({ days, years }, locale) => {
      if (days === 0) return getTimeContentByLocale(locale, 'today');
      if (days === 1) return getTimeContentByLocale(locale, 'yesterday');
      if (years === 0) return { option: 'longMonthDay' };
    },
  },
  messageTime: {
    option: 'monthDay',
    additionalCheck: ({ days }, locale) => {
      if (days === 0)
        return {
          option: 'time',
          time: true,
        };
      if (days === 1) return getTimeContentByLocale(locale, 'yesterday');
      if (days < 7)
        return {
          option: 'weekDay',
        };
    },
  },
  time: {
    option: 'time',
    time: true,
  },
  monthYear: {
    option: 'monthYear',
  },
} as const satisfies DateAndTimeFormats;

export { options, formats };
