import type { Notification } from '@src/types/misc';

type NotificationItemProps = {
  notification: Notification;
  onPress: (notification: Notification) => void;
};

export type { NotificationItemProps };
