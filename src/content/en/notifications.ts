const notifications = {
  title: 'Notifications',
  unreadNotification: (count: number) =>
    `${count} unread notification${count > 1 ? 's' : ''}`,
  titles: {
    caseComment: 'New case comment',
    caseCommentReply: 'New reply to a case comment',
    discussionReply: 'New discussion reply',
    mention: 'You were mentioned',
    newMessage: 'New message',
    recommendationApproved: 'Recommendation approved',
    recommendationOverridden: 'Recommendation overridden',
    caseReopened: 'Approved case was edited',
    reviewRequested: 'Review requested',
    reportCreated: 'New report',
    aiExportReady: 'AI export ready',
  },
  followedCase: (name: string) => `New case from ${name}`,
  followedDiscussion: (name: string) => `New discussion from ${name}`,
  reports: {
    case: 'Case report awaiting review',
    discussion: 'Discussion report awaiting review',
    case_comment: 'Comment report awaiting review',
    discussion_reply: 'Reply report awaiting review',
    profile: 'Profile report awaiting review',
    message: 'Message report awaiting review',
  },
  exportReady: (job: number) => `Export ${job} ready`,
  attachment: 'Sent an attachment',
  markAllAsRead: 'Mark all as read',
  emptyTitle: 'No notifications',
  emptyDescription:
    "You're all caught up! We'll notify you when there's activity.",
} as const;

export default notifications;
