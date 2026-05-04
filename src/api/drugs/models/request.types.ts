import type CheckInteractionsDrugInput from '@api/drugs/models/CheckInteractionsDrugInput.model';

type CheckInteractionsRequest = {
  drugIds?: string[];
  drugs?: CheckInteractionsDrugInput[];
};

export type { CheckInteractionsRequest };
