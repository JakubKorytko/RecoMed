import type { APITypes } from '@api';

type CasesListProps = {
  onSelect: (caseData: APITypes.Cases.MedicalCaseListItem) => void;
  cases: APITypes.Cases.MedicalCaseListItem[];
  searchQuery: string;
  activeTab: string;
  canCreateCase?: boolean;
  activeTabLabel?: string;
  onClearSearch?: () => void;
  onShowAll?: () => void;
};

export type { CasesListProps };
