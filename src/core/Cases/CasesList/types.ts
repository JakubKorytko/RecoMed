import type { APITypes } from '@api';
import type { SortFilter } from '@src/types/filters';

type CasesListProps = {
  onSelect: (caseData: APITypes.Cases.MedicalCase) => void;
  cases: APITypes.Cases.MedicalCase[];
  searchQuery: string;
  activeFilter: SortFilter;
  activeTab: string;
  canCreateCase?: boolean;
  currentUserId?: number;
};

export type { CasesListProps };
