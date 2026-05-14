import type { SortFilter } from '@src/types/filters';
import type { Ionicon } from '@src/types/misc';

type QuickFilterItem = {
  key: SortFilter;
  icon: Ionicon;
  label: string;
};

type QuickFiltersList = QuickFilterItem[];

type QuickFiltersProps = {
  activeFilter: SortFilter;
  onFilterChange: (filter: SortFilter) => void;
};

type QuickFilterChipProps = {
  filter: QuickFilterItem;
  isActive: boolean;
  onPress: () => void;
};

export type {
  QuickFilterItem,
  QuickFiltersList,
  QuickFiltersProps,
  QuickFilterChipProps,
};
