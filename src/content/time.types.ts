import type { time } from '@src/content/time';
import type { LeafPath, LeafValue } from '@src/utils/leafs/types';
import type { Language } from '@src/content/types';

type Time = typeof time;

type EnglishTimeContentPath = LeafPath<Time['en']>;

type TimeContentPath<T extends Language = 'en'> = Extract<
  LeafPath<Time[T]>,
  EnglishTimeContentPath
>;

type TimeContentMethodParams<T extends TimeContentPath> =
  LeafValue<Time['en'], T> extends (...args: infer P) => string ? P : never[];

export type { Time, TimeContentPath, TimeContentMethodParams };
