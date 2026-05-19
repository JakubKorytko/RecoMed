import type { NotificationRelatedType, NotificationType } from './types';
import type { UserTypes } from '@api/endpoints/user';

interface Notification {
  id: number;
  type: NotificationType;
  title: string;
  body: string;
  isRead: boolean;
  createdAt: string;
  relatedType: NotificationRelatedType;
  relatedId: string;
  actor: UserTypes.User | null;
}

export default Notification;
