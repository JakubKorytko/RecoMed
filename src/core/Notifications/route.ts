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
    return `/messages/${notification.relatedId}` as const;
  }

  const relatedType = notification.relatedType;

  if (relatedType === 'report') {
    return '/admin/moderation' as const;
  }

  if (relatedType === 'case') {
    return `/case/${notification.relatedId}` as const;
  }

  if (relatedType === 'discussion') {
    return `/discussion/${notification.relatedId}` as const;
  }

  if (relatedType === 'conversation') {
    return `/messages/${notification.relatedId}` as const;
  }

  switch (notification.type) {
    case 'caseComment':
    case 'caseCommentReply':
    case 'recommendationApproved':
      return `/case/${notification.relatedId}` as const;
    case 'discussionReply':
    case 'mention':
      return `/discussion/${notification.relatedId}` as const;
    case 'reportCreated':
      return '/admin/moderation';
    default:
      return null;
  }
};

export { countUnreadNotifications, getNotificationRoute };
