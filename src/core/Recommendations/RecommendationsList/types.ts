import type { APITypes } from '@api';

type RecommendationsListProps = {
  caseData: APITypes.Cases.MedicalCaseDetail | null;
  startOverride: (draft: APITypes.Cases.RecommendationDraftCard) => void;
  canManage: boolean;
  recommendations: APITypes.Cases.RecommendationDraftCard[];
  overrideTargetId: number | null;
  refreshAll: () => Promise<void>;
  clearDraftEditor: () => void;
  id: string;
};

export type { RecommendationsListProps };
