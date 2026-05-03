// ============ Cases API ============
import bindRoutes from '@api/bindRoutes';
import { Auth } from '@api/APIWrappers';
import type { APITypes } from '@api';
import type { API, PaginatedResponse } from '@api/internal.types';
import type { AddCommentResponse, LikesObject } from '@api/request.types';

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
  getAllCases: (data: PaginatedResponse<APITypes.Cases.MedicalCase> | null) => {
    if (!data) return [];

    return data.results.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  },
  addComment: (comment: APITypes.Cases.CaseComment | null) =>
    !!comment && !!comment.content,
  likeCase: (data: LikesObject | null) => data,
};

// Auth required endpoints
const authApi = Auth({
  $getMyCases: routes.getMyCases.get<APITypes.Cases.MedicalCase[]>(),

  $createCase: routes.createCase.post<
    {
      title: string;
      description: string;
      patientAge: number;
      patientGender: APITypes.Cases.PatientGender;
      symptoms: string[];
      currentMedications: string[];
      diagnosis?: string;
      proposedTreatment?: string;
      tags: string[];
      isUrgent: boolean;
      images: {
        imageUrl: string;
        type: APITypes.Cases.CaseImageType;
        description: string;
      }[];
    },
    APITypes.Cases.MedicalCase
  >(),

  $updateCase: routes.updateCase.patch<
    {
      title?: string;
      description?: string;
      patientAge?: number;
      patientGender?: APITypes.Cases.PatientGender;
      diagnosis?: string;
      proposedTreatment?: string;
      status?: APITypes.Cases.CaseStatus;
      consentToShare?: boolean;
      isDeidentified?: boolean;
      isUrgent?: boolean;
    },
    APITypes.Cases.MedicalCase
  >(),

  $deleteCase: routes.deleteCase.delete<undefined, { deleted: boolean }>(),

  $addComment: routes.addComment.post<
    AddCommentResponse & {
      parentCommentId?: number;
      replyToAuthorName?: string;
      replyToExcerpt?: string;
    },
    APITypes.Cases.CaseComment,
    boolean
  >(transforms.addComment),

  $updateComment: routes.updateComment.patch<
    { commentId: number; content: string },
    APITypes.Cases.CaseComment
  >(),

  $deleteComment: routes.deleteComment.delete<
    { commentId: number; reasonSource?: string },
    { deleted: boolean }
  >(),

  $getCommentHistory: routes.getCommentHistory.get<{
    revisions: APITypes.Cases.CaseCommentRevision[];
    deletions: APITypes.Cases.CaseCommentDeletionRecord[];
  }>(),

  $likeCase: routes.likeCase.post<undefined, LikesObject, LikesObject | null>(
    transforms.likeCase,
  ),

  $likeComment: routes.likeComment.post<
    { commentId: number },
    LikesObject,
    LikesObject | null
  >((data) => data),

  $getCaseHistory:
    routes.getCaseHistory.get<APITypes.Cases.CaseWorkflowEvent[]>(),

  $getCaseContentHistory: routes.getCaseContentHistory.get<{
    revisions: APITypes.Cases.CaseContentRevision[];
    deletions: APITypes.Cases.CaseDeletionRecord[];
  }>(),

  $changeCaseState: routes.changeCaseState.patch<
    {
      toState: APITypes.Cases.CaseStatus;
      reason?: string;
    },
    APITypes.Cases.MedicalCase
  >(),

  $getRecommendations:
    routes.getRecommendations.get<APITypes.Cases.RecommendationDraft[]>(),

  $createRecommendation: routes.createRecommendation.post<
    {
      text: string;
      rationale: string;
      confidence: number;
      citations: string[];
      modelMeta: Record<string, unknown>;
      sourceTimestamps: string[];
      createdBy: 'ai' | 'doctor';
    },
    APITypes.Cases.RecommendationDraft
  >(),

  $approveRecommendation: routes.approveRecommendation.post<
    { recommendationId: number },
    APITypes.Cases.RecommendationDraft
  >(),

  $overrideRecommendation: routes.overrideRecommendation.post<
    {
      recommendationId: number;
      text: string;
      rationale?: string;
      confidence?: number;
      citations?: string[];
    },
    APITypes.Cases.RecommendationDraft
  >(),

  $deleteRecommendation: routes.deleteRecommendation.post<
    { recommendationId: number },
    { deleted: boolean }
  >(),

  $generateRecommendation: routes.generateRecommendation.post<
    undefined,
    APITypes.Cases.RecommendationDraft
  >(),

  $getRecommendationEvents:
    routes.getRecommendationEvents.get<
      APITypes.Cases.RecommendationReviewEvent[]
    >(),

  $getAuditEvents: routes.getAuditEvents.get<APITypes.Cases.AuditEvent[]>(),

  $exportCase: routes.exportCase.get<{
    case: APITypes.Cases.MedicalCase;
    workflowEvents: APITypes.Cases.CaseWorkflowEvent[];
    recommendations: APITypes.Cases.RecommendationDraft[];
    auditEvents: APITypes.Cases.AuditEvent[];
  }>(),
}) satisfies API;

// Public endpoints (no auth required)
const publicApi = {
  $getAllCases: routes.getAllCases.get<
    PaginatedResponse<APITypes.Cases.MedicalCase>,
    APITypes.Cases.MedicalCase[]
  >(transforms.getAllCases),

  $getCaseById: routes.getCaseById.get<APITypes.Cases.MedicalCase>(),

  $getUrgentCases: routes.getUrgentCases.get<APITypes.Cases.MedicalCase[]>(),

  $getDoctorQueue: routes.getDoctorQueue.get<APITypes.Cases.MedicalCase[]>(),

  $getCasesBySpecialization:
    routes.getCasesBySpecialization.get<APITypes.Cases.MedicalCase[]>(),
};

const casesApi = {
  ...authApi,
  ...publicApi,
} satisfies API;

export default casesApi;
export type * as CasesTypes from './models';
