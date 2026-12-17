import type { APITypes } from '@api';
import type { SortFilter } from '@src/types/filters';

type GetFilteredCasesArgs = {
  cases: APITypes.Cases.MedicalCaseListItem[];
  activeTab: string;
  searchQuery: string;
  activeFilter: SortFilter;
  currentUserId?: number;
};

type CasesListProps = {
  onSelect: (caseData: APITypes.Cases.MedicalCaseListItem) => void;
  cases: APITypes.Cases.MedicalCaseListItem[];
  searchQuery: string;
  activeFilter: SortFilter;
  activeTab: string;
  canCreateCase?: boolean;
  currentUserId?: number;
  activeTabLabel?: string;
  onClearSearch?: () => void;
  onShowAll?: () => void;
};

export type { CasesListProps, GetFilteredCasesArgs };
