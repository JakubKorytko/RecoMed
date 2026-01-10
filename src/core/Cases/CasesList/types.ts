import type { MedicalCase } from '@src/types/case';

type SortFilter = 'latest' | 'mostLiked' | 'mostDiscussed' | 'withImages';

type CasesListProps = {
  onSelect: (caseData: MedicalCase) => void;
  cases: MedicalCase[];
  searchQuery: string;
  activeFilter: SortFilter;
  activeTab: string;
};

export type { SortFilter, CasesListProps };
