import type { Refs } from '@src/refs';

const FILTER_KEYS = [
  'all',
  'cardiology',
  'neurology',
  'oncology',
  'pediatrics',
  'surgery',
  'radiology',
] as const;

const SORT_OPTIONS: Refs['sort']['physician'][] = [
  'reputation',
  'name',
  'online',
];

export { FILTER_KEYS, SORT_OPTIONS };
