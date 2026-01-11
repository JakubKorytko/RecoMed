import type { APITypes } from '@api';

// Mock Notifications
const notifications: APITypes.Notifications.Notification[] = [
  {
    id: 'notif-1',
    type: 'caseComment',
    title: 'New comment on your case',
    body: 'Dr. Michael Roberts commented on "Complex heart failure with multiple comorbidities"',
    isRead: false,
    createdAt: '2024-12-27T14:30:00Z',
    relatedId: 'case-1',
  },
  {
    id: 'notif-2',
    type: 'discussionReply',
    title: 'New reply to your discussion',
    body: 'Dr. James Park replied to "SGLT2 inhibitors in non-diabetic heart failure"',
    isRead: false,
    createdAt: '2024-12-27T11:30:00Z',
    relatedId: 'disc-1',
  },
  {
    id: 'notif-3',
    type: 'mention',
    title: 'You were mentioned',
    body: 'Dr. Emily Watson mentioned you in a discussion about anticoagulation',
    isRead: true,
    createdAt: '2024-12-26T15:00:00Z',
    relatedId: 'disc-2',
  },
  {
    id: 'notif-4',
    type: 'newMessage',
    title: 'New message',
    body: 'Dr. David Kim sent you a message',
    isRead: false,
    createdAt: '2024-12-26T18:30:00Z',
    relatedId: 'conv-3',
  },
];

export default notifications;
