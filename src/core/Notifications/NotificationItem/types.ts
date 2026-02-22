import type { APITypes } from '@api';

type NotificationItemProps = {
  notification: APITypes.Notifications.Notification;
  onPress: (notification: APITypes.Notifications.Notification) => void;
};

export type { NotificationItemProps };
