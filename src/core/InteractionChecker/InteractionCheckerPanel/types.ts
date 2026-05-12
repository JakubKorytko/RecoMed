import type { APITypes } from '@api';
import type { ContentMethodParams, ContentPath } from '@src/content/types';

type InteractionCheckerPanelViewProps = {
  embedded: boolean;
  onBack?: () => void;
  colors: {
    border: { default: string };
    error: string;
    primary: { [key: number]: string; 500: string };
    text: { primary: string; secondary: string; tertiary: string };
    warning: string;
    background: { primary: string; tertiary: string };
  };
  content: <T extends ContentPath>(
    path: T,
    ...args: ContentMethodParams<T>
  ) => string;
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
  onSearch: (query: string) => void;
  onCategorySelect: (category: APITypes.Drugs.DrugCategory) => void;
  onClearCategory: () => void;
  onAddDrug: (drug: APITypes.Drugs.DrugInfo) => void;
  onRemoveDrug: (id: number) => void;
  onCheckInteractions: () => void;
};

export type { InteractionCheckerPanelViewProps };
