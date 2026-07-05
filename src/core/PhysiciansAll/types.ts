import type { Refs } from '@src/refs';
import type { FILTER_KEYS } from '#app/PhysiciansAll/options';
import type { ReactNode } from 'react';
import type { APIStatusValue, APITypes } from '@api';

type SortOption = Refs['sort']['physician'];

type FilterKey = (typeof FILTER_KEYS)[number];
type PhysiciansAllLabels = {
  title: string;
  registered: string;
  searchPlaceholder: string;
  onlineText: string;
  sortBy: string;
  sortReputation: string;
  sortName: string;
  sortOnline: string;
  empty: string;
};

type PhysiciansAllProviderProps = {
  children: ReactNode;
};

type PhysiciansAllContextValue = {
  labels: PhysiciansAllLabels;
  filters: Record<FilterKey, string>;
  filterKeys: readonly FilterKey[];
  physicians: APITypes.User.UserPhysicianListItem[];
  physiciansStatus: APIStatusValue;
  refreshing: boolean;
  searchQuery: string;
  selectedFilter: FilterKey;
  sortBy: SortOption;
  setSearchQuery: (value: string) => void;
  setSelectedFilter: (value: FilterKey) => void;
  setSortBy: (value: SortOption) => void;
  onRefresh: () => Promise<void>;
};

type FilterChipProps = {
  label: string;
  isActive: boolean;
  onPress: () => void;
};

export type {
  SortOption,
  FilterKey,
  PhysiciansAllLabels,
  PhysiciansAllProviderProps,
  PhysiciansAllContextValue,
  FilterChipProps,
};
