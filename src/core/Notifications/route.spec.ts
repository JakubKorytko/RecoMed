import { countUnreadNotifications, getNotificationRoute } from './route';
import {
  emitNotificationChange,
  subscribeToNotificationChanges,
} from './events';
import type { APITypes } from '@api';

const assertEqual = <T>(actual: T, expected: T) => {
  if (actual !== expected) {
    throw new Error(`Expected ${String(expected)}, received ${String(actual)}`);
  }
};

const makeNotification = (
  overrides: Partial<APITypes.Notifications.Notification>,
): APITypes.Notifications.Notification =>
  ({
    id: 1,
    type: 'newMessage',
    title: 'New message',
    body: 'Hello',
    isRead: false,
    createdAt: '2026-05-03T16:00:00.000Z',
    relatedType: 'conversation',
    relatedId: '42',
    actor: null,
    ...overrides,
  }) as APITypes.Notifications.Notification;

assertEqual(countUnreadNotifications([]), 0);
assertEqual(
  countUnreadNotifications([
    makeNotification({ id: 1, isRead: false }),
    makeNotification({ id: 2, isRead: true }),
    makeNotification({ id: 3, isRead: false }),
  ]),
  2,
);

assertEqual(
  getNotificationRoute(
    makeNotification({ relatedType: 'case', relatedId: '7' }),
  ),
  '/case/7',
);
assertEqual(
  getNotificationRoute(
    makeNotification({
      type: 'newMessage',
      relatedType: 'case',
      relatedId: '13',
    }),
  ),
  '/chat/13',
);
assertEqual(
  getNotificationRoute(
    makeNotification({ relatedType: 'discussion', relatedId: '9' }),
  ),
  '/discussion/9',
);
assertEqual(
  getNotificationRoute(
    makeNotification({ relatedType: 'conversation', relatedId: '11' }),
  ),
  '/chat/11',
);
assertEqual(
  getNotificationRoute(
    makeNotification({ relatedType: 'report', relatedId: '5' }),
  ),
  '/moderation',
);

let callCount = 0;
const unsubscribe = subscribeToNotificationChanges(() => {
  callCount += 1;
});

emitNotificationChange({ source: 'socket' });
unsubscribe();
emitNotificationChange({ source: 'read-all' });

assertEqual(callCount, 1);
