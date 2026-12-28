import React, { createContext, useContext, useState } from 'react';
import useSpecialty from '@src/utils/useSpecialty';
import { useContent } from '@src/context/ContentContext';
import { useAPI } from '@api';
import { FILTER_KEYS } from '#app/PhysiciansAll/options';
import type {
  FilterKey,
  SortOption,
  PhysiciansAllLabels,
  PhysiciansAllProviderProps,
  PhysiciansAllContextValue,
} from '#app/PhysiciansAll/types';

const PhysiciansAllContext = createContext<PhysiciansAllContextValue | null>(
  null,
);

function PhysiciansAllProvider({ children }: PhysiciansAllProviderProps) {
  const { content, contentGroup } = useContent();
  const {
    value: physicians,
    status: physiciansStatus,
    refresh: refetchPhysicians,
  } = useAPI('user$getAllPhysicians', {
    placeholder: [],
  });
  const { specialtyLabel } = useSpecialty();
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<FilterKey>('all');
  const [sortBy, setSortBy] = useState<SortOption>('reputation');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPhysicians = physicians
    .filter((physician) => {
      if (
        selectedFilter !== 'all' &&
        physician.specialization !== selectedFilter
      ) {
        return false;
      }
      if (!normalizedQuery) return true;

      return (
        physician.name.toLowerCase().includes(normalizedQuery) ||
        physician.hospital.toLowerCase().includes(normalizedQuery) ||
        physician.specialization.toLowerCase().includes(normalizedQuery) ||
        specialtyLabel(physician.specialization)
          .toLowerCase()
          .includes(normalizedQuery)
      );
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'reputation':
          return b.reputation - a.reputation;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'online':
          return (b.isOnline ? 1 : 0) - (a.isOnline ? 1 : 0);
        default:
          return 0;
      }
    });

  const onlineCount = filteredPhysicians.filter(
    (physician) => physician.isOnline,
  ).length;

  const filters = contentGroup('physician.all.filters');

  const labels: PhysiciansAllLabels = {
    title: content('physician.all.title'),
    registered: content('physician.all.registered', physicians.length),
    searchPlaceholder: content('physician.all.searchPlaceholder'),
    onlineText: content('physician.all.physiciansOnline', onlineCount),
    sortBy: content('physician.all.sortBy'),
    sortReputation: content('physician.all.reputation'),
    sortName: content('physician.all.name'),
    sortOnline: content('physician.all.online'),
    empty: content('physician.all.noPhysiciansFound'),
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchPhysicians();
    setRefreshing(false);
  };

  const value: PhysiciansAllContextValue = {
    labels,
    filters,
    filterKeys: FILTER_KEYS,
    physicians: filteredPhysicians,
    physiciansStatus,
    refreshing,
    searchQuery,
    selectedFilter,
    sortBy,
    setSearchQuery,
    setSelectedFilter,
    setSortBy,
    onRefresh,
  };

  return (
    <PhysiciansAllContext.Provider value={value}>
      {children}
    </PhysiciansAllContext.Provider>
  );
}

function usePhysiciansAll() {
  const context = useContext(PhysiciansAllContext);
  if (!context) {
    throw new Error(
      'usePhysiciansAll must be used within PhysiciansAllProvider',
    );
  }
  return context;
}

export { PhysiciansAllProvider, usePhysiciansAll };
