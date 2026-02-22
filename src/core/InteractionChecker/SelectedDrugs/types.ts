import type { APITypes } from '@api';

type SelectedDrugsProps = {
  drugs: APITypes.Drugs.DrugInfo[];
  onRemove: (id: string) => void;
};

export type { SelectedDrugsProps };
