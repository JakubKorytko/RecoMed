// ============ Messages API ============
import { simulateAPIOperation } from '@api/helpers';
import mockUsers from '@api/user/users';
import userApi from '@api/user';
import mockMessages from './messages';
import mockConversations from './conversations';
import type { API } from '@api/types';
import type { Conversation, Message } from '@src/types/message';

const currentUser = userApi._currentUser;

const messagesApi = {
  $getConversations: async (): Promise<Conversation[]> => {
    await simulateAPIOperation(500);
    return mockConversations.sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );
  },

  $getConversationById: async (
    conversationId: string,
  ): Promise<Conversation | null> => {
    await simulateAPIOperation(300);
    return mockConversations.find((c) => c.id === conversationId) || null;
  },

  $getMessages: async (conversationId: string): Promise<Message[]> => {
    await simulateAPIOperation(400);
    return mockMessages[conversationId] || [];
  },

  $sendMessage: async (
    conversationId: string,
    content: string,
  ): Promise<Message> => {
    await simulateAPIOperation(300, conversationId);
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      content,
      status: 'sent',
      createdAt: new Date().toISOString(),
    };
    return newMessage;
  },

  $markAsRead: async (conversationId: string): Promise<boolean> => {
    await simulateAPIOperation(200, conversationId);
    return true;
  },

  $startConversation: async (userId: string): Promise<Conversation> => {
    await simulateAPIOperation(500);
    const otherUser = mockUsers.find((u) => u.id === userId);
    const newConversation: Conversation = {
      id: `conv-${Date.now()}`,
      participants: [currentUser, otherUser!],
      lastMessage: {
        id: `msg-${Date.now()}`,
        senderId: currentUser.id,
        content: '',
        status: 'sent',
        createdAt: new Date().toISOString(),
      },
      unreadCount: 0,
      updatedAt: new Date().toISOString(),
    };
    return newConversation;
  },
} as const satisfies API;

export default messagesApi;
