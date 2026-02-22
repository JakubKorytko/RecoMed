// ============ Cases API ============
import APIEndpoint from '@api/APIEndpoint.internal';
import type MedicalCase from './models/MedicalCase.model';
import type { APITypes } from '@api';
import type { API, PaginatedResponse } from '@api/internal.types';

const casesApi = {
  $getAllCases: APIEndpoint('/cases/').get<
    PaginatedResponse<APITypes.Cases.MedicalCase>,
    APITypes.Cases.MedicalCase[]
  >((data) => {
    if (!data) return [];

    return data.results.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }),

  $getCaseById: APIEndpoint('/cases/:caseId').get<APITypes.Cases.MedicalCase>(),

  $getUrgentCases:
    APIEndpoint('/cases/urgent/').get<APITypes.Cases.MedicalCase[]>(),

  $getCasesBySpecialization: APIEndpoint(
    '/cases/by_specialization/?specialization=:specialization',
  ).get<MedicalCase[]>(),

  $getMyCases: APIEndpoint('/cases/my_cases/').get<MedicalCase[]>(),

  $createCase: APIEndpoint('/cases/').post<
    Partial<MedicalCase>,
    APITypes.Cases.MedicalCase
  >(),

  $addComment: APIEndpoint('/cases/:caseId/comments').post<
    { content: string },
    APITypes.Cases.CaseComment,
    boolean
  >((comment) => {
    return !!comment && !!comment.content;
  }),

  $likeCase: APIEndpoint('/cases/:caseId/like').post<
    undefined,
    { likes: number },
    boolean
  >((data) => {
    return !!data && !!data.likes;
  }),
} as const satisfies API;

export default casesApi;
export type * as CasesTypes from './models';
