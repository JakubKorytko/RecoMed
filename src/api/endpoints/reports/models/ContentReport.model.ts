import type {
  ReportResolutionAction,
  ReportStatus,
  ReportTargetType,
} from './types';

interface ContentReport {
  id: number;
  targetType: ReportTargetType;
  targetId: number;
  targetUrl: string;
  targetAuthorId: number | null;
  targetAuthorName: string;
  targetSnapshot: Record<string, unknown>;
  reason: string;
  details: string;
  status: ReportStatus;
  reviewedAt: string | null;
  resolutionAction: ReportResolutionAction | '';
  resolutionReason: string;
  resolutionCategory: string;
  createdAt: string;
}

export type { ReportTargetType, ReportStatus, ReportResolutionAction };
export default ContentReport;
