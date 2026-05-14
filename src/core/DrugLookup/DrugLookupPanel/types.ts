import type { APITypes } from '@api';

type DrugLookupPanelProps = {
  embedded?: boolean;
  onBack?: () => void;
  onOpenInteractionChecker?: () => void;
};

type DrugLookupCategory = APITypes.Drugs.DrugCategory;

export type { DrugLookupPanelProps, DrugLookupCategory };
