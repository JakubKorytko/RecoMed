import type { Dispatch, SetStateAction } from 'react';
import type { APIStatusValue, APITypes } from '@api';
import type { Tab } from '@components/TabBar/types';
import type { SortFilter } from '@src/types/filters';

export type CasesScreenData = {
  headerTitle: string;
  headerSubtitle: string;
  searchPlaceholder: string;
  activeTab: string;
  setActiveTab: Dispatch<SetStateAction<string>>;
  tabs: Tab[];
  searchQuery: string;
  setSearchQuery: Dispatch<SetStateAction<string>>;
  activeFilter: SortFilter;
  onFilterChange: (filter: SortFilter) => void;
  casesListStatus: APIStatusValue;
  visibleCases: APITypes.Cases.MedicalCase[];
  urgentCasesStatus: APIStatusValue;
  urgentCases: APITypes.Cases.MedicalCase[];
  refreshing: boolean;
  onRefresh: () => Promise<void>;
  onCasePress: (caseData: APITypes.Cases.MedicalCase) => void;
  onUrgentCasesPress: () => void;
  userCanCreateCase: boolean;
  currentUserId?: number;
  onCreateCase: () => void;
};
