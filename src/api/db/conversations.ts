// Mock Conversations
import users from '@api/db/users';
import userApi from '@api/user';

import messages from './messages';
import type { APITypes } from '@api';

const currentUser = userApi._currentUser;

const conversations: APITypes.Messages.Conversation[] = [
  {
    id: 'conv-1',
    participants: [currentUser, users[1]],
    lastMessage: messages['conv-1'][messages['conv-1'].length - 1],
    unreadCount: 1,
    updatedAt: '2024-12-27T16:45:00Z',
  },
  {
    id: 'conv-2',
    participants: [currentUser, users[2]],
    lastMessage: messages['conv-2'][messages['conv-2'].length - 1],
    unreadCount: 0,
    updatedAt: '2024-12-27T14:20:00Z',
  },
  {
    id: 'conv-3',
    participants: [currentUser, users[5]],
    lastMessage: messages['conv-3'][messages['conv-3'].length - 1],
    unreadCount: 2,
    updatedAt: '2024-12-26T18:30:00Z',
  },
];

export default conversations;
