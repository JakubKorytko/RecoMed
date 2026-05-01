type ReportTargetType =
  | 'case'
  | 'discussion'
  | 'case_comment'
  | 'discussion_reply';

type ReportStatus = 'open' | 'resolved';
type ReportResolutionAction = 'removed' | 'dismissed';

interface ContentReport {
  id: number;
  targetType: ReportTargetType;
  targetId: number;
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
