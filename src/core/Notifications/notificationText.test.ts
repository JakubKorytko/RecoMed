import { notificationBody, notificationTitle } from './notificationText';
import type { APITypes } from '@api';

const content = jest.fn(
  (path: string, ...args: unknown[]) => `${path}:${args.join(',')}`,
);

const make = (
  overrides: Partial<APITypes.Notifications.Notification>,
): APITypes.Notifications.Notification => ({
  id: 1,
  type: 'caseComment',
  actorName: 'Ann Lee',
  params: {},
  body: 'Hello',
  isRead: false,
  createdAt: '2026-05-03T16:00:00.000Z',
  relatedType: 'case',
  relatedId: '42',
  ...overrides,
});

it('words the title from the type and the author', () => {
  expect(notificationTitle(make({}), content)).toBe(
    'notifications.titles.caseComment:',
  );
  expect(notificationTitle(make({ type: 'followedCase' }), content)).toBe(
    'notifications.followedCase:Ann Lee',
  );
});

it('keeps user text and words the rest', () => {
  expect(notificationBody(make({}), content)).toBe('Hello');
  expect(
    notificationBody(make({ type: 'newMessage', body: '' }), content),
  ).toBe('notifications.attachment:');
  expect(
    notificationBody(
      make({ type: 'reportCreated', params: { target: 'case' }, body: '' }),
      content,
    ),
  ).toBe('notifications.reports.case:');
});
