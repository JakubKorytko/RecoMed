import type { Refs } from '@src/refs';
import type { FILTER_KEYS } from '#app/PhysiciansAll/options';

type SortOption = Refs['sort']['physician'];

type FilterKey = (typeof FILTER_KEYS)[number];

export type { SortOption, FilterKey };
