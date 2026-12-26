// ============ Cases API ============
import { Auth } from '@api/APIWrappers';
import bindRoutes from '@api/helpers/bindRoutes';
import { SLOW_REQUEST } from '@api/helpers/fetchWithTimeout';
import type {
  AuditEvent,
  CaseComment,
  CaseCommentDeletionRecord,
  CaseCommentRevision,
  CaseContentRevision,
  CaseDeletionRecord,
  CaseStatus,
  CaseWorkflowEvent,
  MedicalCaseListItem,
  MedicalCaseDetail,
  RecommendationDraft,
  RecommendationDraftCard,
  RecommendationReviewEvent,
} from './models';
import type {
  CreateCaseRequest,
  GenerateRecommendationRequest,
  UpdateCaseRequest,
} from './models/request.types';
import type { API, PaginatedResponse } from '@api/types/internal.types';
import type { AddCommentResponse, LikesObject } from '@api/types/request.types';
import type { RecommendationCreatedBy } from './models/types';

const authRoutes = {
  getAllCases: '/cases/',
  getCasesByAuthor: '/cases/?author_id=:authorId',
  getCaseById: '/cases/:caseId/',
  getUrgentCases: '/cases/urgent/',
  getDoctorQueue: '/cases/doctor_queue/',
  getMyCases: '/cases/my_cases/',
  createCase: '/cases/',
  updateCase: '/cases/:caseId/',
  deleteCase: '/cases/:caseId/',
  addComment: '/cases/:caseId/add_comment/',
  updateComment: '/cases/:caseId/update_comment/',
  deleteComment: '/cases/:caseId/delete_comment/',
  getCommentHistory: '/cases/:caseId/comment_history/?comment_id=:commentId',
  likeComment: '/cases/:caseId/like_comment/',
  acceptComment: '/cases/:caseId/accept_comment/',
  likeCase: '/cases/:caseId/like/',
  getCaseHistory: '/cases/:caseId/history/',
  getCaseContentHistory: '/cases/:caseId/content_history/',
  changeCaseState: '/cases/:caseId/change_state/',
  assignCase: '/cases/:caseId/assign/',
  escalateCase: '/cases/:caseId/escalate/',
  getRecommendations: '/cases/:caseId/recommendations/',
  getRecommendationById: '/cases/:caseId/recommendations/:draftId/',
  createRecommendation: '/cases/:caseId/recommendations/',
  approveRecommendation: '/cases/:caseId/approve_recommendation/',
  overrideRecommendation: '/cases/:caseId/override_recommendation/',
  deleteRecommendation: '/cases/:caseId/delete_recommendation/',
  generateRecommendation: '/cases/:caseId/generate_recommendation/',
  getRecommendationEvents: '/cases/:caseId/recommendation_events/',
  getAuditEvents: '/cases/:caseId/audit_events/',
  exportCase: '/cases/:caseId/export_case/',
} as const;

const routes = bindRoutes({
  ...authRoutes,
});

const transforms = {
  getAllCases: (data: PaginatedResponse<MedicalCaseListItem> | null) => {
    if (!data) return [];

    return data.results.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  },
  getCasesByAuthor: (data: PaginatedResponse<MedicalCaseListItem> | null) => {
    if (!data) return [];
    return data.results.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  },
  addComment: (comment: CaseComment | null) => {
    if (!comment || !comment.content) {
      return null;
    }
    return comment;
  },
  likeCase: (data: LikesObject | null) => data,
};

const authApi = Auth({
  $getAllCases: routes.getAllCases.get<
    PaginatedResponse<MedicalCaseListItem>,
    MedicalCaseListItem[]
  >({ transform: transforms.getAllCases }),

  $getCasesByAuthor: routes.getCasesByAuthor.get<
    PaginatedResponse<MedicalCaseListItem>,
    MedicalCaseListItem[]
  >({ transform: transforms.getCasesByAuthor }),

  $getCaseById: routes.getCaseById.get<MedicalCaseDetail>(),

  $getUrgentCases: routes.getUrgentCases.get<MedicalCaseListItem[]>(),

  $getDoctorQueue: routes.getDoctorQueue.get<MedicalCaseListItem[]>(),

  $getMyCases: routes.getMyCases.get<MedicalCaseListItem[]>(),

  $createCase: routes.createCase.post<CreateCaseRequest, MedicalCaseDetail>(),

  $updateCase: routes.updateCase.patch<UpdateCaseRequest, MedicalCaseDetail>(),

  $deleteCase: routes.deleteCase.delete<undefined, { deleted: boolean }>(),

  $addComment: routes.addComment.post<
    AddCommentResponse & {
      parentCommentId?: number;
      replyToAuthorName?: string;
      replyToExcerpt?: string;
    },
    CaseComment,
    CaseComment | null
  >({ transform: transforms.addComment }),

  $updateComment: routes.updateComment.patch<
    { commentId: number; content: string },
    CaseComment
  >(),

  $deleteComment: routes.deleteComment.delete<
    { commentId: number; reasonSource?: string },
    { deleted: boolean }
  >(),

  $getCommentHistory: routes.getCommentHistory.get<{
    revisions: CaseCommentRevision[];
    deletions: CaseCommentDeletionRecord[];
  }>(),

  $likeCase: routes.likeCase.post<undefined, LikesObject, LikesObject | null>({
    transform: transforms.likeCase,
  }),

  $likeComment: routes.likeComment.post<
    { commentId: number },
    LikesObject,
    LikesObject | null
  >({ transform: (data) => data }),

  $acceptComment: routes.acceptComment.post<
    { commentId: number },
    { commentId: number; isAcceptedAnswer: boolean }
  >(),

  $getCaseHistory: routes.getCaseHistory.get<CaseWorkflowEvent[]>(),

  $getCaseContentHistory: routes.getCaseContentHistory.get<{
    revisions: CaseContentRevision[];
    deletions: CaseDeletionRecord[];
  }>(),

  $changeCaseState: routes.changeCaseState.patch<
    {
      toState: CaseStatus;
      reason?: string;
    },
    MedicalCaseDetail
  >(),

  $assignCase: routes.assignCase.patch<
    {
      assigneeId?: number;
      contributorIds?: number[];
    },
    MedicalCaseDetail
  >(),
  $escalateCase: routes.escalateCase.patch<
    {
      secondOpinionAssigneeId: number;
    },
    MedicalCaseDetail
  >(),

  $getRecommendations:
    routes.getRecommendations.get<RecommendationDraftCard[]>(),

  $getRecommendationById:
    routes.getRecommendationById.get<RecommendationDraft>(),

  $createRecommendation: routes.createRecommendation.post<
    {
      text: string;
      rationale: string;
      confidence: number;
      citations: string[];
      modelMeta: Record<string, unknown>;
      sourceTimestamps: string[];
      provenance?: Record<string, unknown>;
      createdBy: RecommendationCreatedBy;
    },
    RecommendationDraft
  >(),

  $approveRecommendation: routes.approveRecommendation.post<
    { recommendationId: number },
    RecommendationDraft
  >(),

  $overrideRecommendation: routes.overrideRecommendation.post<
    {
      recommendationId: number;
      text: string;
      rationale?: string;
      confidence?: number;
      citations?: string[];
      modelMeta?: Record<string, unknown>;
      sourceTimestamps?: string[];
    },
    RecommendationDraft
  >(),

  $deleteRecommendation: routes.deleteRecommendation.post<
    { recommendationId: number },
    { deleted: boolean }
  >(),

  $generateRecommendation: routes.generateRecommendation.post<
    GenerateRecommendationRequest,
    RecommendationDraft
  >(SLOW_REQUEST),

  $getRecommendationEvents:
    routes.getRecommendationEvents.get<RecommendationReviewEvent[]>(),

  $getAuditEvents: routes.getAuditEvents.get<AuditEvent[]>(),

  $exportCase: routes.exportCase.get<{
    case: MedicalCaseDetail;
    workflowEvents: CaseWorkflowEvent[];
    recommendations: RecommendationDraft[];
    auditEvents: AuditEvent[];
  }>(SLOW_REQUEST),
}) satisfies API;

const casesApi = authApi satisfies API;

export default casesApi;
export type * as CasesTypes from './models';
