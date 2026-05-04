import type { APITypes } from '@api';

interface RecommendationDraft {
  id: number;
  text: string;
  rationale: string;
  confidence: number;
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
  createdBy: 'ai' | 'doctor';
  warningState:
    | 'none'
    | 'missing_context'
    | 'high_risk_drug'
    | 'contraindicated';
  isFinal: boolean;
  approvedBy: APITypes.User.User | null;
  approvedAt: string | null;
  overrideOf: number | null;
  hasOverrides: boolean;
  overriddenById: number | null;
  author: APITypes.User.User | null;
  createdAt: string;
  updatedAt: string;
}

export default RecommendationDraft;
