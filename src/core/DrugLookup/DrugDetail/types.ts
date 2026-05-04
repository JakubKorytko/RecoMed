import type { APITypes } from '@api';

type DrugDetailProps = {
  drug: APITypes.Drugs.DrugInfo;
  onClose: () => void;
};

export type { DrugDetailProps };
