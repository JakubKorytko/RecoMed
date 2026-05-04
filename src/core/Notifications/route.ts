import type { APITypes } from '@api';

const countUnreadNotifications = (
  notifications: APITypes.Notifications.Notification[],
) =>
  notifications.reduce(
    (count, notification) => count + (notification.isRead ? 0 : 1),
    0,
  );

const getNotificationRoute = (
  notification: APITypes.Notifications.Notification,
) => {
  if (notification.type === 'newMessage') {
    return `/chat/${notification.relatedId}`;
  }

  const relatedType = notification.relatedType;

  if (relatedType === 'report') {
    return '/moderation';
  }

  if (relatedType === 'case') {
    return `/case/${notification.relatedId}`;
  }

  if (relatedType === 'discussion') {
    return `/discussion/${notification.relatedId}`;
  }

  if (relatedType === 'conversation') {
    return `/chat/${notification.relatedId}`;
  }

  switch (notification.type) {
    case 'caseComment':
    case 'caseCommentReply':
    case 'recommendationApproved':
      return `/case/${notification.relatedId}`;
    case 'discussionReply':
    case 'mention':
      return `/discussion/${notification.relatedId}`;
    case 'reportCreated':
      return '/moderation';
    default:
      return null;
  }
};

export { countUnreadNotifications, getNotificationRoute };
