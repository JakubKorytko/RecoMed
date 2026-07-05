import type { APITypes } from '@api';

type DraftCard = {
  text: string;
  rationale: string;
  overrideTargetId: number | null;
  mode: 'create' | 'override';
};

type RecommendationsManagerProps = {
  recommendations: APITypes.Cases.RecommendationDraftCard[];
  draftCard: DraftCard;
  setDraftCard: (card: DraftCard) => void;
  id: string;
  refreshAll: () => Promise<void>;
  clearDraftEditor: () => void;
  notifyFailure: (message: string) => void;
  reviewEvents: APITypes.Cases.RecommendationReviewEvent[];
  setDraftCardY: (y: number) => void;
};

export type { DraftCard, RecommendationsManagerProps };
