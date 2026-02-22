import type { APITypes } from '@api';

type DrugListProps = {
  drugs: APITypes.Drugs.DrugInfo[];
  showLimit?: number;
  onDrugSelect: (drug: APITypes.Drugs.DrugInfo) => void;
};

export type { DrugListProps };
