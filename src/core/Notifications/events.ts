import type {
  NotificationChangeEvent,
  NotificationChangeListener,
} from './types';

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

export { emitNotificationChange, subscribeToNotificationChanges };
