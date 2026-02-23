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
  getCasesBySpecialization:
    '/cases/by_specialization/?specialization=:specialization',
} as const;

const authRoutes = {
  getMyCases: '/cases/my_cases/',
  createCase: '/cases/',
  addComment: '/cases/:caseId/comments/',
  likeCase: '/cases/:caseId/like/',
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
  likeCase: (data: LikesObject | null) => !!data && !!data.likes,
};

// Auth required endpoints
const authApi = Auth({
  $getMyCases: routes.getMyCases.get<APITypes.Cases.MedicalCase[]>(),

  $createCase: routes.createCase.post<
    Partial<APITypes.Cases.MedicalCase>,
    APITypes.Cases.MedicalCase
  >(),

  $addComment: routes.addComment.post<
    AddCommentResponse,
    APITypes.Cases.CaseComment,
    boolean
  >(transforms.addComment),

  $likeCase: routes.likeCase.post<undefined, LikesObject, boolean>(
    transforms.likeCase,
  ),
}) satisfies API;

// Public endpoints (no auth required)
const publicApi = {
  $getAllCases: routes.getAllCases.get<
    PaginatedResponse<APITypes.Cases.MedicalCase>,
    APITypes.Cases.MedicalCase[]
  >(transforms.getAllCases),

  $getCaseById: routes.getCaseById.get<APITypes.Cases.MedicalCase>(),

  $getUrgentCases: routes.getUrgentCases.get<APITypes.Cases.MedicalCase[]>(),

  $getCasesBySpecialization:
    routes.getCasesBySpecialization.get<APITypes.Cases.MedicalCase[]>(),
};

const casesApi = {
  ...authApi,
  ...publicApi,
} satisfies API;

export default casesApi;
export type * as CasesTypes from './models';
