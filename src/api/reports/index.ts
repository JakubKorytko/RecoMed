import bindRoutes from '@api/bindRoutes';
import { Auth } from '@api/APIWrappers';
import type { API } from '@api/internal.types';
import type { APITypes } from '@api';

const authRoutes = {
  createReport: '/reports/',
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
}) satisfies API;

export default reportsApi;
export type * as ReportsTypes from './models';
