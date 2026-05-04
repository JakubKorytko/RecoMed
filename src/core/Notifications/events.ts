import type { APITypes } from '@api';

type NotificationChangeEvent = {
  notification?: APITypes.Notifications.Notification;
  source: 'socket' | 'read' | 'read-all';
};

type NotificationChangeListener = (event: NotificationChangeEvent) => void;

const listeners = new Set<NotificationChangeListener>();

const emitNotificationChange = (event: NotificationChangeEvent) => {
  listeners.forEach((listener) => {
    listener(event);
  });
};

const subscribeToNotificationChanges = (
  listener: NotificationChangeListener,
) => {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
};

export type { NotificationChangeEvent, NotificationChangeListener };
export { emitNotificationChange, subscribeToNotificationChanges };
