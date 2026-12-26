import type { APIStatusValue, APITypes } from '@api';

type CaseManagementPanelsProps = {
  caseData: APITypes.Cases.MedicalCaseDetail;
  historyEvents: APITypes.Cases.CaseWorkflowEvent[] | null;
  historyStatus: APIStatusValue;
  recommendations: APITypes.Cases.RecommendationDraftCard[] | null;
  recommendationsStatus: APIStatusValue;
  onApproveRecommendation: (recommendationId: number) => Promise<void>;
  onStateTransition: (
    toState: APITypes.Cases.CaseStatus,
    secondOpinionAssigneeId?: number,
  ) => Promise<void>;
  onOpenRecommendations: () => void;
  onRetryRecommendations: () => void;
  onRetryHistory: () => void;
  onParticipantsChanged: () => Promise<void>;
};

export type { CaseManagementPanelsProps };
