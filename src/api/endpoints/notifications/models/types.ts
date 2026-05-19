import type { Refs } from '@src/refs';

type NotificationType = Refs['notification']['type'];
type NotificationRelatedType =
  | 'case'
  | 'discussion'
  | 'conversation'
  | 'report'
  | 'ai_job'
  | '';

export type { NotificationRelatedType, NotificationType };
