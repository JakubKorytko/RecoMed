import type { formats, options } from "./options";

type DateAndTimeOptions = Record<string, Intl.DateTimeFormatOptions>;

type DateAndTimeFormatInfo = {
  option: DateAndTimeOption;
  time?: boolean;
};

type DateAndTimeFormatInfoWithAdditionalCheck = DateAndTimeFormatInfo & {
  additionalCheck?: DateAndTimeAdditionalCheck;
};

type DateAndTimeFormat = keyof typeof formats;

type DateAndTimeOption = keyof typeof options;

type DateAndTimeFormats = Record<
  string,
  DateAndTimeFormatInfoWithAdditionalCheck
>;

type DateAndTimeAdditionalCheck = (
  relativeTime: DateAndTimeRelativeTime,
) => string | undefined | DateAndTimeFormatInfo;

type DateAndTimeRelativeTime = {
  mins: number;
  hours: number;
  days: number;
  years: number;
};

export type {
  DateAndTimeOptions,
  DateAndTimeFormatInfo,
  DateAndTimeFormatInfoWithAdditionalCheck,
  DateAndTimeFormat,
  DateAndTimeOption,
  DateAndTimeFormats,
  DateAndTimeAdditionalCheck,
  DateAndTimeRelativeTime,
};
