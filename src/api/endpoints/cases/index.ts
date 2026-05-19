// ============ Cases API ============
import { Auth } from '@api/APIWrappers';
import bindRoutes from '@api/helpers/bindRoutes';
import type {
  AuditEvent,
  CaseComment,
  CaseCommentDeletionRecord,
  CaseCommentRevision,
  CaseContentRevision,
  CaseDeletionRecord,
  CaseStatus,
  CaseWorkflowEvent,
  MedicalCase,
  RecommendationDraft,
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

const publicRoutes = {
  getAllCases: '/cases/',
  getCaseById: '/cases/:caseId/',
  getUrgentCases: '/cases/urgent/',
  getDoctorQueue: '/cases/doctor_queue/',
  getCasesBySpecialization:
    '/cases/by_specialization/?specialization=:specialization',
} as const;

const authRoutes = {
  getMyCases: '/cases/my_cases/',
  createCase: '/cases/',
  updateCase: '/cases/:caseId/',
  deleteCase: '/cases/:caseId/',
  addComment: '/cases/:caseId/add_comment/',
  updateComment: '/cases/:caseId/update_comment/',
  deleteComment: '/cases/:caseId/delete_comment/',
  getCommentHistory: '/cases/:caseId/comment_history/?comment_id=:commentId',
  likeComment: '/cases/:caseId/like_comment/',
  likeCase: '/cases/:caseId/like/',
  getCaseHistory: '/cases/:caseId/history/',
  getCaseContentHistory: '/cases/:caseId/content_history/',
  changeCaseState: '/cases/:caseId/change_state/',
  getRecommendations: '/cases/:caseId/recommendations/',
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
  ...publicRoutes,
  ...authRoutes,
});

const transforms = {
  getAllCases: (data: PaginatedResponse<MedicalCase> | null) => {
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

// Auth required endpoints
const authApi = Auth({
  $getMyCases: routes.getMyCases.get<MedicalCase[]>(),

  $createCase: routes.createCase.post<CreateCaseRequest, MedicalCase>(),

  $updateCase: routes.updateCase.patch<UpdateCaseRequest, MedicalCase>(),

  $deleteCase: routes.deleteCase.delete<undefined, { deleted: boolean }>(),

  $addComment: routes.addComment.post<
    AddCommentResponse & {
      parentCommentId?: number;
      replyToAuthorName?: string;
      replyToExcerpt?: string;
    },
    CaseComment,
    CaseComment | null
  >(transforms.addComment),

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

  $likeCase: routes.likeCase.post<undefined, LikesObject, LikesObject | null>(
    transforms.likeCase,
  ),

  $likeComment: routes.likeComment.post<
    { commentId: number },
    LikesObject,
    LikesObject | null
  >((data) => data),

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
    MedicalCase
  >(),

  $getRecommendations: routes.getRecommendations.get<RecommendationDraft[]>(),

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
  >(),

  $getRecommendationEvents:
    routes.getRecommendationEvents.get<RecommendationReviewEvent[]>(),

  $getAuditEvents: routes.getAuditEvents.get<AuditEvent[]>(),

  $exportCase: routes.exportCase.get<{
    case: MedicalCase;
    workflowEvents: CaseWorkflowEvent[];
    recommendations: RecommendationDraft[];
    auditEvents: AuditEvent[];
  }>(),
}) satisfies API;

// Public endpoints (no auth required)
const publicApi = {
  $getAllCases: routes.getAllCases.get<
    PaginatedResponse<MedicalCase>,
    MedicalCase[]
  >(transforms.getAllCases),

  $getCaseById: routes.getCaseById.get<MedicalCase>(),

  $getUrgentCases: routes.getUrgentCases.get<MedicalCase[]>(),

  $getDoctorQueue: routes.getDoctorQueue.get<MedicalCase[]>(),

  $getCasesBySpecialization:
    routes.getCasesBySpecialization.get<MedicalCase[]>(),
};

const casesApi = {
  ...authApi,
  ...publicApi,
} satisfies API;

export default casesApi;
export type * as CasesTypes from './models';
