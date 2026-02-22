import type { SortFilter } from '@src/types/filters';

type QuickFiltersProps = {
  activeFilter: SortFilter;
  onFilterChange: (filter: SortFilter) => void;
};

export type { QuickFiltersProps };
