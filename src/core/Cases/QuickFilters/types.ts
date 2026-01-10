import type { SortFilter } from '#app/Cases/CasesList/types';

type QuickFiltersProps = {
  activeFilter: SortFilter;
  onFilterChange: (filter: SortFilter) => void;
};

export type { QuickFiltersProps };
