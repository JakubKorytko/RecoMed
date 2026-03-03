import type { APITypes } from '@api';

type SelectedDrugsProps = {
  drugs: APITypes.Drugs.DrugInfo[];
  onRemove: (id: number) => void;
};

export type { SelectedDrugsProps };
