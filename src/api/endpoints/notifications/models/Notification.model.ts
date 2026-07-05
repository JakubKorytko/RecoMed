import type { NotificationRelatedType, NotificationType } from './types';

interface Notification {
  id: number;
  type: NotificationType;
  title: string;
  body: string;
  isRead: boolean;
  createdAt: string;
  relatedType: NotificationRelatedType;
  relatedId: string;
}

export default Notification;
