import getConversationRoute from '#app/Messages/getConversationRoute';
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
  isWide = false,
) => {
  if (notification.type === 'newMessage') {
    return getConversationRoute(notification.relatedId, isWide);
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
    return getConversationRoute(notification.relatedId, isWide);
  }

  switch (notification.type) {
    case 'caseComment':
    case 'caseCommentReply':
    case 'recommendationApproved':
    case 'recommendationOverridden':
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
