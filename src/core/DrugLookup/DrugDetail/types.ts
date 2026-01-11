import type { APITypes } from '@api';

type DrugDetailProps = {
  drug: APITypes.Drugs.DrugInfo;
  onClose: () => void;
  onPrescribingInfo: (drug: APITypes.Drugs.DrugInfo) => void;
  onShare: (drug: APITypes.Drugs.DrugInfo) => void;
};

export type { DrugDetailProps };
