import type { APIStatusValue, APITypes } from '@api';

type CaseManagementPanelsProps = {
  caseData: APITypes.Cases.MedicalCaseDetail;
  historyEvents: APITypes.Cases.CaseWorkflowEvent[] | null;
  historyStatus: APIStatusValue;
  recommendations: APITypes.Cases.RecommendationDraftCard[] | null;
  recommendationsStatus: APIStatusValue;
  onApproveRecommendation: (recommendationId: number) => Promise<void>;
  onStateTransition: (toState: APITypes.Cases.CaseStatus) => Promise<void>;
  onOpenRecommendations: () => void;
};

export type { CaseManagementPanelsProps };
