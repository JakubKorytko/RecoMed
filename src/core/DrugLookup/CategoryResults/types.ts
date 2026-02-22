import type { APITypes } from '@api';

type CategoryResultsProps = {
  category: APITypes.Drugs.DrugCategory;
  searching: boolean;
  results: APITypes.Drugs.DrugInfo[];
  onBack: () => void;
  onDrugSelect: (drug: APITypes.Drugs.DrugInfo) => void;
};

export type { CategoryResultsProps };
