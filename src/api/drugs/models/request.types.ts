import type CheckInteractionsDrugInput from '@api/drugs/models/CheckInteractionsDrugInput.model';

type SupportedLanguage = 'en' | 'pl';

type CheckInteractionsRequest = {
  drugIds?: string[];
  drugs?: CheckInteractionsDrugInput[];
  language?: SupportedLanguage;
};

export type { CheckInteractionsRequest };
