import type { Refs } from '@src/refs';

type NotificationType = Refs['notification']['type'];
type NotificationRelatedType =
  | 'case'
  | 'discussion'
  | 'conversation'
  | 'report'
  | 'ai_job'
  | '';
type ReportTarget =
  | 'case'
  | 'discussion'
  | 'case_comment'
  | 'discussion_reply'
  | 'profile'
  | 'message';

export type { NotificationRelatedType, NotificationType, ReportTarget };
