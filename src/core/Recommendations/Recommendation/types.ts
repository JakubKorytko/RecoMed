import type { APITypes } from '@api';

type RecommendationProps = {
  item: APITypes.Cases.RecommendationDraftCard;
  caseId: number;
  caseData: APITypes.Cases.MedicalCaseDetail | null;
  handleApprove: (recommendationId: number) => Promise<void>;
  handleDeleteRecommendation: (recommendationId: number) => Promise<void>;
  startOverride: (draft: APITypes.Cases.RecommendationDraftCard) => void;
  canManage: boolean;
};

type RecommendationEvidenceSectionProps = {
  caseId: number;
  draftId: number;
};

export type { RecommendationProps, RecommendationEvidenceSectionProps };
