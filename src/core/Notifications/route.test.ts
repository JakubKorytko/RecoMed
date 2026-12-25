import { countUnreadNotifications, getNotificationRoute } from './route';
import {
  emitNotificationChange,
  subscribeToNotificationChanges,
} from './events';
import type { APITypes } from '@api';

const makeNotification = (
  overrides: Partial<APITypes.Notifications.Notification>,
): APITypes.Notifications.Notification => ({
  id: 1,
  type: 'caseComment',
  actorName: 'Ann Lee',
  params: {},
  body: 'Hello',
  isRead: false,
  createdAt: '2026-05-03T16:00:00.000Z',
  relatedType: 'conversation',
  relatedId: '42',
  ...overrides,
});

it('counts unread notifications', () => {
  expect(countUnreadNotifications([])).toBe(0);
  expect(
    countUnreadNotifications([
      makeNotification({ id: 1, isRead: false }),
      makeNotification({ id: 2, isRead: true }),
      makeNotification({ id: 3, isRead: false }),
    ]),
  ).toBe(2);
});

it.each([
  [{ relatedType: 'case', relatedId: '7' }, '/case/7'],
  [
    { type: 'newMessage', relatedType: 'case', relatedId: '13' },
    '/messages/13',
  ],
  [{ relatedType: 'discussion', relatedId: '9' }, '/discussion/9'],
  [{ relatedType: 'conversation', relatedId: '11' }, '/messages/11'],
  [{ relatedType: 'report', relatedId: '5' }, '/admin/moderation'],
] as const)('routes %o to %s', (overrides, route) => {
  expect(getNotificationRoute(makeNotification(overrides))).toBe(route);
});

it('routes conversation notifications to the messages tab on wide', () => {
  expect(
    getNotificationRoute(
      makeNotification({ relatedType: 'conversation', relatedId: '11' }),
      true,
    ),
  ).toEqual({ pathname: '/(tabs)/messages', params: { chatId: '11' } });
});

it('stops notifying after unsubscribe', () => {
  const listener = jest.fn();
  const unsubscribe = subscribeToNotificationChanges(listener);

  emitNotificationChange({ source: 'socket' });
  unsubscribe();
  emitNotificationChange({ source: 'read-all' });

  expect(listener).toHaveBeenCalledTimes(1);
});
