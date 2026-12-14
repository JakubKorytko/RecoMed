import type { APITypes } from '@api';

type InteractionCheckerPanelViewProps = {
  embedded: boolean;
  onBack?: () => void;
  searchQuery: string;
  searching: boolean;
  searchResults: APITypes.Drugs.DrugInfo[];
  selectedCategory: APITypes.Drugs.DrugCategory | null;
  selectedDrugs: APITypes.Drugs.DrugInfo[];
  checking: boolean;
  interactions: APITypes.Drugs.InteractionResult[];
  nonInteractionWarnings: APITypes.Drugs.NonInteractionWarning[];
  hasChecked: boolean;
  interactionCheckNotice: string | null;
  generalKnowledge: string[];
  missingInteractionData: string[];
  onSearch: (query: string) => void;
  onCategorySelect: (category: APITypes.Drugs.DrugCategory) => void;
  onClearCategory: () => void;
  onAddDrug: (drug: APITypes.Drugs.DrugInfo) => void;
  onRemoveDrug: (id: number) => void;
  onCheckInteractions: () => void;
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
  InteractionCheckerPanelViewProps,
  InteractionCheckerPanelProps,
  InteractionCheckResponse,
};
