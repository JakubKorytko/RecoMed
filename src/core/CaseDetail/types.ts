import type { APIStatusValue, APITypes } from '@api';
import type { ReportTarget } from '#app/Moderation/shared.types';
import type { ReplyingTo } from '#app/Cases/CaseComments/types';

type CaseDetailViewProps = {
  caseData: APITypes.Cases.MedicalCase;
  recommendations: APITypes.Cases.RecommendationDraft[] | null;
  recommendationsStatus: APIStatusValue;
  historyEvents: APITypes.Cases.CaseWorkflowEvent[] | null;
  historyStatus: APIStatusValue;
  replyingTo: ReplyingTo | null;
  setReplyingTo: (replyingTo: ReplyingTo | null) => void;
  setSelectedImage: (image: APITypes.Cases.CaseImage | null) => void;
  setReportTarget: (target: ReportTarget | null) => void;
  refreshCase: () => Promise<void>;
  refreshRecommendations: () => Promise<void>;
  onApproveRecommendation: (recommendationId: number) => Promise<void>;
  onStateTransition: (toState: APITypes.Cases.CaseStatus) => Promise<void>;
  onOpenRecommendations: () => void;
  onCommentPosted?: (payload?: { commentId: number }) => Promise<void>;
};

export type { CaseDetailViewProps };
