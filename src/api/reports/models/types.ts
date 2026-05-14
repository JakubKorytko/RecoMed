type ReportTargetType =
  | 'case'
  | 'discussion'
  | 'case_comment'
  | 'discussion_reply'
  | 'profile'
  | 'message';

type ReportStatus = 'open' | 'resolved';
type ReportResolutionAction = 'removed' | 'rejected';

export type { ReportTargetType, ReportStatus, ReportResolutionAction };
