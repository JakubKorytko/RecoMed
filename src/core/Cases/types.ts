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
  visibleCases: APITypes.Cases.MedicalCaseListItem[];
  urgentCasesStatus: APIStatusValue;
  urgentCases: APITypes.Cases.MedicalCaseListItem[];
  refreshing: boolean;
  onRefresh: () => Promise<void>;
  onCasePress: (caseData: APITypes.Cases.MedicalCaseListItem) => void;
  onUrgentCasesPress: () => void;
  userCanCreateCase: boolean;
  currentUserId?: number;
  onCreateCase: () => void;
};
