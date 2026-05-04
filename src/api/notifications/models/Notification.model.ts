import type { APITypes } from '@api';
import type { NotificationRelatedType } from './types';

interface Notification {
  id: number;
  type: APITypes.Notifications.NotificationType;
  title: string;
  body: string;
  isRead: boolean;
  createdAt: string;
  relatedType: NotificationRelatedType;
  relatedId: string;
  actor: APITypes.User.User | null;
}

export default Notification;
