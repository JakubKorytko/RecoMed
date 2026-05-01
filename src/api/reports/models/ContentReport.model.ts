type ReportTargetType =
  | 'case'
  | 'discussion'
  | 'case_comment'
  | 'discussion_reply';

interface ContentReport {
  id: number;
  targetType: ReportTargetType;
  targetId: number;
  reason: string;
  details: string;
  createdAt: string;
}

export type { ReportTargetType };
export default ContentReport;
