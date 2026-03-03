import type { APITypes } from '@api';

interface Notification {
  id: number;
  type: APITypes.Notifications.NotificationType;
  title: string;
  body: string;
  isRead: boolean;
  createdAt: string;
  relatedId: string;
}

export default Notification;
