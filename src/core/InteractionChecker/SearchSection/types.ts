import type { APITypes } from '@api';

type SearchSectionProps = {
  searchQuery: string;
  onSearch: (query: string) => void;
  searching: boolean;
  searchResults: APITypes.Drugs.DrugInfo[];
  selectedCategory: APITypes.Drugs.DrugCategory | null;
  onCategorySelect: (category: APITypes.Drugs.DrugCategory) => void;
  onClearCategory: () => void;
  onAddDrug: (drug: APITypes.Drugs.DrugInfo) => void;
  selectedDrugIds: string[];
  availableDrugs: APITypes.Drugs.DrugInfo[];
};

export type { SearchSectionProps };
