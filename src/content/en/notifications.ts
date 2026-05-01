const notifications = {
  title: 'Notifications',
  unreadNotification: (count: number) =>
    `${count} unread notification${count > 1 ? 's' : ''}`,
  markAllAsRead: 'Mark all as read',
  emptyTitle: 'No notifications',
  emptyDescription:
    "You're all caught up! We'll notify you when there's activity.",
} as const;

export default notifications;
