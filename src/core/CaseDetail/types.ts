import type { APIStatusValue, APITypes } from '@api';
import type { ReportTarget } from '#app/Moderation/shared.types';
import type { ReplyingTo } from '#app/Cases/CaseComments/types';
import type { ScrollViewRef } from '@components/ScrollView/types';

type CaseDetailViewProps = {
  caseData: APITypes.Cases.MedicalCaseDetail;
  recommendations: APITypes.Cases.RecommendationDraftCard[] | null;
  recommendationsStatus: APIStatusValue;
  historyEvents: APITypes.Cases.CaseWorkflowEvent[] | null;
  historyStatus: APIStatusValue;
  replyingTo: ReplyingTo | null;
  setReplyingTo: (replyingTo: ReplyingTo | null) => void;
  setSelectedImage: (image: APITypes.Cases.CaseImage | null) => void;
  setReportTarget: (target: ReportTarget | null) => void;
  refreshCase: () => Promise<void>;
  revalidateCase: () => Promise<void>;
  refreshRecommendations: () => Promise<void>;
  refreshHistory: () => Promise<void>;
  onApproveRecommendation: (recommendationId: number) => Promise<void>;
  onStateTransition: (
    toState: APITypes.Cases.CaseStatus,
    secondOpinionAssigneeId?: number,
  ) => Promise<void>;
  onOpenRecommendations: () => void;
  onCommentPosted?: (payload: {
    commentId: number;
    comment: APITypes.Cases.CaseComment;
  }) => void;
  setThreadScrollView?: (scrollView: ScrollViewRef | null) => void;
  onThreadScroll?: (offsetY: number) => void;
};

type CaseDetailScreenData = {
  caseStatus: APIStatusValue;
  onRetry: () => void;
  caseViewProps: CaseDetailViewProps | null;
  scrollView: ScrollViewRef | null;
  setScrollView: (scrollView: ScrollViewRef | null) => void;
  getScrollOffset: () => number;
  onScrollOffsetChange: (offsetY: number) => void;
  postScrollCommentId: number | null;
  clearPostScrollComment: () => void;
};

type CommentPostedPayload = {
  commentId: number;
  comment: APITypes.Cases.CaseComment;
};

export type { CaseDetailViewProps, CaseDetailScreenData, CommentPostedPayload };
