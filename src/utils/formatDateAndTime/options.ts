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

const relativeTimeAdditionalCheck: DateAndTimeAdditionalCheck = ({
  mins,
  hours,
  days,
}) => {
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days}d ago`;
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
    additionalCheck: ({ days, years }) => {
      if (days === 0) return 'Today';
      if (days === 1) return 'Yesterday';
      if (years === 0) return { option: 'longMonthDay' };
    },
  },
  messageTime: {
    option: 'monthDay',
    additionalCheck: ({ days }) => {
      if (days === 0)
        return {
          option: 'time',
          time: true,
        };
      if (days === 1) return 'Yesterday';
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
} as const satisfies DateAndTimeFormats;

export { options, formats };
