import type { APITypes } from '@api';

type RecommendationsListProps = {
  caseData: APITypes.Cases.MedicalCase | null;
  startOverride: (draft: APITypes.Cases.RecommendationDraft) => void;
  canManage: boolean;
  recommendations: APITypes.Cases.RecommendationDraft[] | null;
  overrideTargetId: number | null;
  refreshAll: () => Promise<void>;
  clearDraftEditor: () => void;
  id: string;
};

export type { RecommendationsListProps };
