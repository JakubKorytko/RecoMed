// Mock Messages for a conversation
import mockUsers from '@api/user/users';
import userApi from '@api/user';
import type { Message } from '@src/types/message';

const currentUser = userApi._currentUser;

const mockMessages: Record<string, Message[]> = {
  'conv-1': [
    {
      id: 'msg-1-1',
      senderId: currentUser.id,
      content:
        'Hi Michael, I reviewed your stroke case. Very interesting presentation for a 32-year-old.',
      status: 'read',
      createdAt: '2024-12-26T12:00:00Z',
    },
    {
      id: 'msg-1-2',
      senderId: mockUsers[1].id,
      content: 'Yes, definitely unusual. The workup has been challenging.',
      status: 'read',
      createdAt: '2024-12-26T12:15:00Z',
    },
    {
      id: 'msg-1-3',
      senderId: currentUser.id,
      content:
        'Given her age and no clear risk factors, I would strongly recommend a bubble study. PFO is surprisingly common in cryptogenic stroke in young patients.',
      status: 'read',
      createdAt: '2024-12-26T12:30:00Z',
    },
    {
      id: 'msg-1-4',
      senderId: mockUsers[1].id,
      content:
        'Great point. Ordering TEE now. Will keep you posted on results.',
      status: 'read',
      createdAt: '2024-12-26T13:00:00Z',
    },
    {
      id: 'msg-1-5',
      senderId: mockUsers[1].id,
      content:
        'Thanks for your input on the stroke case. The TEE showed a PFO as suspected!',
      status: 'delivered',
      createdAt: '2024-12-27T16:45:00Z',
    },
  ],
} as const;

export default mockMessages;
