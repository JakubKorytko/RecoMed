import type { APITypes } from '@api';

type NotificationsContentProps = {
  embedded?: boolean;
  onClose?: () => void;
};

type NotificationListItem = APITypes.Notifications.Notification;

export type { NotificationsContentProps, NotificationListItem };
