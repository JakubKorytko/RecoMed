// Mock Conversations
import mockUsers from '@api/user/users';
import userApi from '@api/user';
import type { Conversation } from '@src/types/message';

// Mock conversations for the first user in the mock users array
const currentUser = userApi._currentUser;
const mockConversations: Conversation[] = [
  {
    id: 'conv-1',
    participants: [currentUser, mockUsers[1]],
    lastMessage: {
      id: 'msg-1',
      senderId: mockUsers[1].id,
      content:
        'Thanks for your input on the stroke case. The TEE showed a PFO as suspected!',
      status: 'delivered',
      createdAt: '2024-12-27T16:45:00Z',
    },
    unreadCount: 1,
    updatedAt: '2024-12-27T16:45:00Z',
  },
  {
    id: 'conv-2',
    participants: [currentUser, mockUsers[2]],
    lastMessage: {
      id: 'msg-2',
      senderId: currentUser.id,
      content:
        'Would you be available for a case consultation next week? Complex breast cancer patient.',
      status: 'read',
      createdAt: '2024-12-27T14:20:00Z',
    },
    unreadCount: 0,
    updatedAt: '2024-12-27T14:20:00Z',
  },
  {
    id: 'conv-3',
    participants: [currentUser, mockUsers[5]],
    lastMessage: {
      id: 'msg-3',
      senderId: mockUsers[5].id,
      content:
        'The ferritin came back at 12,000! Definitely looks like MAS. Starting treatment now.',
      status: 'delivered',
      createdAt: '2024-12-26T18:30:00Z',
    },
    unreadCount: 2,
    updatedAt: '2024-12-26T18:30:00Z',
  },
];

export default mockConversations;
