import type {
  NotificationRelatedType,
  NotificationType,
  ReportTarget,
} from './types';

interface Notification {
  id: number;
  type: NotificationType;
  actorName: string;
  params: { target?: ReportTarget; job?: number };
  /** Text a user wrote; empty when the whole notification is worded here. */
  body: string;
  isRead: boolean;
  createdAt: string;
  relatedType: NotificationRelatedType;
  relatedId: string;
}

export default Notification;
