import bindRoutes from '@api/bindRoutes';
import { Auth } from '@api/APIWrappers';
import type { API } from '@api/internal.types';
import type { APITypes } from '@api';

const authRoutes = {
  createReport: '/reports/',
  reviewerQueue: '/reports/reviewer_queue/',
  reviewerHistory: '/reports/history/',
  resolveReport: '/reports/:reportId/resolve/',
} as const;

const routes = bindRoutes(authRoutes);

const reportsApi = Auth({
  $createReport: routes.createReport.post<
    {
      targetType: APITypes.Reports.ReportTargetType;
      targetId: number;
      reason: string;
      details?: string;
    },
    APITypes.Reports.ContentReport
  >(),
  $getReviewerQueue:
    routes.reviewerQueue.get<APITypes.Reports.ContentReport[]>(),
  $getReviewerHistory:
    routes.reviewerHistory.get<APITypes.Reports.ContentReport[]>(),
  $resolveReport: routes.resolveReport.patch<
    {
      action: APITypes.Reports.ReportResolutionAction;
      reason: string;
      category?: string;
    },
    APITypes.Reports.ContentReport
  >(),
}) satisfies API;

export default reportsApi;
export type * as ReportsTypes from './models';
