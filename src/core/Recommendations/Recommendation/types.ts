import type { APITypes } from '@api';

type RecommendationProps = {
  item: APITypes.Cases.RecommendationDraft;
  caseData: APITypes.Cases.MedicalCase | null;
  handleApprove: (recommendationId: number) => Promise<void>;
  handleDeleteRecommendation: (recommendationId: number) => Promise<void>;
  startOverride: (draft: APITypes.Cases.RecommendationDraft) => void;
  canManage: boolean;
};

type RecommendationEvidenceSectionProps = {
  item: APITypes.Cases.RecommendationDraft;
};

export type { RecommendationProps, RecommendationEvidenceSectionProps };
