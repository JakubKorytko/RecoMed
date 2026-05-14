import type { APITypes } from '@api';
import type { Ionicon } from '@src/types/misc';

type NotificationConfigItem = {
  icon: Ionicon;
  color: string;
};

type NotificationConfigMap = Record<
  APITypes.Notifications.Notification['type'],
  NotificationConfigItem
>;

type NotificationItemProps = {
  notification: APITypes.Notifications.Notification;
  onPress: (notification: APITypes.Notifications.Notification) => void;
};

export type {
  NotificationConfigItem,
  NotificationConfigMap,
  NotificationItemProps,
};
