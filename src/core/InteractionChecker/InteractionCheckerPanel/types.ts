import type { APITypes } from '@api';
import type { DrugSearch } from '#app/InteractionChecker/SearchSection/types';

type CheckResults = {
  interactions: APITypes.Drugs.InteractionResult[];
  nonInteractionWarnings: APITypes.Drugs.NonInteractionWarning[];
  generalKnowledge: string[];
  missingInteractionData: string[];
  notice: string | null;
};

type InteractionCheckerPanelViewProps = {
  embedded: boolean;
  onBack?: () => void;
  search: DrugSearch;
  selectedDrugs: APITypes.Drugs.DrugInfo[];
  onRemoveDrug: (id: number) => void;
  checking: boolean;
  onCheckInteractions: () => void;
  // Null until a check has run.
  results: CheckResults | null;
};

type InteractionCheckerPanelProps = {
  embedded?: boolean;
  onBack?: () => void;
};

type InteractionCheckResponse = {
  value?: {
    interactions?: APITypes.Drugs.InteractionResult[];
    nonInteractionWarnings?: APITypes.Drugs.NonInteractionWarning[];
    summary?: string;
    generalKnowledge?: string[];
    missingInteractionData?: string[];
    disclaimer?: string;
  };
};

export type {
  CheckResults,
  InteractionCheckerPanelViewProps,
  InteractionCheckerPanelProps,
  InteractionCheckResponse,
};
