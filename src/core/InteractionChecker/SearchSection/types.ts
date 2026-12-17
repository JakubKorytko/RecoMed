import type { APITypes } from '@api';

type DrugSearch = {
  query: string;
  onSearch: (query: string) => void;
  searching: boolean;
  results: APITypes.Drugs.DrugInfo[];
  category: APITypes.Drugs.DrugCategory | null;
  onCategorySelect: (category: APITypes.Drugs.DrugCategory) => void;
  onClearCategory: () => void;
  onAddDrug: (drug: APITypes.Drugs.DrugInfo) => void;
};

type SearchSectionProps = {
  search: DrugSearch;
  selectedDrugIds: string[];
};

export type { DrugSearch, SearchSectionProps };
