import type RecommendationDraftCard from './RecommendationDraftCard.model';

/** GET /cases/:id/recommendations/:draftId/ and mutation responses. */
interface RecommendationDraft extends RecommendationDraftCard {
  citations: string[];
  modelMeta: Record<string, unknown>;
  sourceTimestamps: string[];
  provenance: Record<string, unknown>;
  groundingContext?: {
    sourceType: string;
    sourceId: number;
    title: string;
    snippet: string;
    sourceTimestamp: string;
    score: number;
    specialty: string;
    evidenceQuality: string;
    metadata: Record<string, unknown>;
  }[];
  overriddenById: number | null;
}

export default RecommendationDraft;
