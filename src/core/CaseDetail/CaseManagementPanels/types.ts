import type { APIStatusValue, APITypes } from '@api';

type CaseManagementPanelsProps = {
  caseData: APITypes.Cases.MedicalCase;
  historyEvents: APITypes.Cases.CaseWorkflowEvent[] | null;
  historyStatus: APIStatusValue;
  recommendations: APITypes.Cases.RecommendationDraft[] | null;
  recommendationsStatus: APIStatusValue;
  onApproveRecommendation: (recommendationId: number) => Promise<void>;
  onStateTransition: (toState: APITypes.Cases.CaseStatus) => Promise<void>;
  onOpenRecommendations: () => void;
};

export type { CaseManagementPanelsProps };
