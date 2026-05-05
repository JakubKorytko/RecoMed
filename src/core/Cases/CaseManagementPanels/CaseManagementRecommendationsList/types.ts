import type { APITypes } from '@api';

type CaseManagementRecommendationsListProps = {
  recommendations: APITypes.Cases.RecommendationDraft[];
  onApproveRecommendation: (recommendationId: number) => Promise<void>;
  onOpenRecommendations: () => void;
  caseData: APITypes.Cases.MedicalCase;
};

export type { CaseManagementRecommendationsListProps };
