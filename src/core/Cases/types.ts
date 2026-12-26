import type { Dispatch, SetStateAction } from 'react';
import type { APIStatusValue, APITypes } from '@api';
import type { Tab } from '@components/TabBar/types';
import type { SortFilter } from '@src/types/filters';

export type CasesScreenData = {
  header: { title: string; subtitle?: string };
  search: {
    placeholder: string;
    query: string;
    onChange: Dispatch<SetStateAction<string>>;
  };
  tabs: {
    items: Tab[];
    active: string;
    onChange: Dispatch<SetStateAction<string>>;
  };
  filter: { active: SortFilter; onChange: (filter: SortFilter) => void };
  list: {
    status: APIStatusValue;
    cases: APITypes.Cases.MedicalCaseListItem[];
    onCasePress: (caseData: APITypes.Cases.MedicalCaseListItem) => void;
    canCreateCase: boolean;
    popularTags: string[];
    onTagPress: (tag: string) => void;
    onEndReached: () => void;
    onRetry: () => void;
    activeTabLabel?: string;
    onClearSearch: () => void;
    onShowAll: () => void;
  };
  urgent: {
    status: APIStatusValue;
    cases: APITypes.Cases.MedicalCaseListItem[];
    onPress: () => void;
  };
  refresh: { refreshing: boolean; onRefresh: () => Promise<void> };
  onCreateCase: () => void;
};
