import type { APITypes } from '@api';

type CaseManagementRecommendationsListProps = {
  recommendations: APITypes.Cases.RecommendationDraftCard[];
  onApproveRecommendation: (recommendationId: number) => Promise<void>;
  onOpenRecommendations: () => void;
  caseData: APITypes.Cases.MedicalCaseDetail;
};

export type { CaseManagementRecommendationsListProps };
