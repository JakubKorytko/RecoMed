import { formats, options } from './options';
import type {
  DateAndTimeFormat,
  DateAndTimeOption,
  DateAndTimeRelativeTime,
} from './types';

const formatDateAndTime = (
  dateString: string | Date,
  formatType: DateAndTimeFormat,
  locale: Intl.LocalesArgument,
) => {
  const format = formats[formatType];
  const relativeTime = getRelativeTime(dateString);

  let option: DateAndTimeOption = format.option;
  let time: boolean = 'time' in format && format.time;

  const originalResult = formatDateString({ dateString, option, locale, time });

  if (!('additionalCheck' in format)) {
    return originalResult;
  }

  const additionalCheckResult = format.additionalCheck(relativeTime);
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
}: {
  dateString: string | Date;
  option: DateAndTimeOption;
  locale: Intl.LocalesArgument;
  time?: boolean;
}) => {
  const date = new Date(dateString);
  if (time) return date.toLocaleTimeString(locale, options[option]);
  return date.toLocaleDateString(locale, options[option]);
};

const getRelativeTime = (
  dateString: string | Date,
): DateAndTimeRelativeTime => {
  const now = new Date();
  const date = new Date(dateString);
  const ms = now.getTime() - date.getTime();
  const mins = Math.floor(ms / (1000 * 60));
  const hours = Math.floor(ms / (1000 * 60 * 60));
  const days = Math.floor(hours / 24);
  const years = Math.floor(days / 365);

  return {
    mins,
    hours,
    days,
    years,
  };
};

export default formatDateAndTime;
