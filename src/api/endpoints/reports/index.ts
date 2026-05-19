import { Auth } from '@api/APIWrappers';
import bindRoutes from '@api/helpers/bindRoutes';
import type {
  ContentReport,
  ReportTargetType,
  ReportResolutionAction,
} from '@api/endpoints/reports/models';
import type { API } from '@api/types/internal.types';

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
      targetType: ReportTargetType;
      targetId: number;
      reason: string;
      details?: string;
    },
    ContentReport
  >(),
  $getReviewerQueue: routes.reviewerQueue.get<ContentReport[]>(),
  $getReviewerHistory: routes.reviewerHistory.get<ContentReport[]>(),
  $resolveReport: routes.resolveReport.patch<
    {
      action: ReportResolutionAction;
      reason: string;
      category?: string;
    },
    ContentReport
  >(),
}) satisfies API;

export default reportsApi;
export type * as ReportsTypes from './models';
