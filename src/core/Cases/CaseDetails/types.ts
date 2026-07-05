import type { APIStatusValue, APITypes } from '@api';
import type { ReportTarget } from '#app/Moderation/shared.types';
import type { ReplyingTo } from '#app/Cases/CaseComments/types';

type CaseDetailsProps = {
  caseData: APITypes.Cases.MedicalCaseDetail;
  refreshCase: () => Promise<void>;
  recommendations: APITypes.Cases.RecommendationDraftCard[] | null;
  recommendationsStatus: APIStatusValue;
  refreshRecommendations: () => Promise<void>;
  setReportTarget: (target: ReportTarget) => void;
  setSelectedImage: (image: APITypes.Cases.CaseImage | null) => void;
  setReplyingTo: (replyingTo: ReplyingTo | null) => void;
  showManagementPanels?: boolean;
  showCommentsSection?: boolean;
};

type LocalLikeState = {
  likes: number;
  liked: boolean;
} | null;

export type { CaseDetailsProps, LocalLikeState };
