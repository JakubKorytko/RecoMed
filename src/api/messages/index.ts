// ============ Messages API ============
import { simulateAPIOperation } from '@api/helpers';
import users from '@api/db/users';
import userApi from '@api/user';
import messages from '@api/db/messages';
import conversations from '@api/db/conversations';
import type { APITypes } from '@api';
import type { API } from '@api/internal.types';

const currentUser = userApi._currentUser;

const messagesApi = {
  $getConversations: async (): Promise<APITypes.Messages.Conversation[]> => {
    await simulateAPIOperation(500);
    return conversations.sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );
  },

  $getConversationById: async (
    conversationId: string,
  ): Promise<APITypes.Messages.Conversation | null> => {
    await simulateAPIOperation(300);
    return conversations.find((c) => c.id === conversationId) || null;
  },

  $getMessages: async (
    conversationId: string,
  ): Promise<APITypes.Messages.Message[]> => {
    await simulateAPIOperation(400);
    return messages[conversationId] || [];
  },

  $sendMessage: async (
    conversationId: string,
    content: string,
  ): Promise<APITypes.Messages.Message> => {
    await simulateAPIOperation(300, conversationId);
    const newMessage: APITypes.Messages.Message = {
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

  $startConversation: async (
    userId: string,
  ): Promise<APITypes.Messages.Conversation> => {
    await simulateAPIOperation(500);
    const otherUser = users.find((u) => u.id === userId);
    const newConversation: APITypes.Messages.Conversation = {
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
export type * as MessagesTypes from './models';
