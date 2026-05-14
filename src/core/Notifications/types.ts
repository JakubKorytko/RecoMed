import type { APITypes } from '@api';

type NotificationChangeSource = 'socket' | 'read' | 'read-all';

type NotificationChangeEvent = {
  notification?: APITypes.Notifications.Notification;
  source: NotificationChangeSource;
};

type NotificationChangeListener = (event: NotificationChangeEvent) => void;

export type {
  NotificationChangeSource,
  NotificationChangeEvent,
  NotificationChangeListener,
};
