// ============ Messages API ============
import APIEndpoint from '@api/APIEndpoint.internal';
import type { APITypes } from '@api';
import type { API, PaginatedResponse } from '@api/internal.types';

const messagesApi = {
  $getConversations: APIEndpoint('/messages/').get<
    PaginatedResponse<APITypes.Messages.Conversation>,
    APITypes.Messages.Conversation[]
  >((data) => {
    if (!data) return [];
    return data.results.sort(
      (a: APITypes.Messages.Conversation, b: APITypes.Messages.Conversation) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );
  }),

  $getConversationById: APIEndpoint(
    '/messages/:conversationId',
  ).get<APITypes.Messages.Conversation>(),

  $getMessages: APIEndpoint('/messages/:conversationId/messages/').get<
    APITypes.Messages.Message[]
  >(),

  $sendMessage: APIEndpoint('/messages/:conversationId/send_message/').post<
    { content: string },
    APITypes.Messages.Message
  >(),

  $markAsRead: APIEndpoint('/messages/:conversationId/mark_as_read/').post<
    undefined,
    { status: string } | { detail: string },
    boolean
  >((data) => !!data && 'status' in data && data.status === 'success'),

  $startConversation: APIEndpoint('/messages/start_conversation/').post<
    { userId: string },
    APITypes.Messages.Conversation
  >(),
} as const satisfies API;

export default messagesApi;
export type * as MessagesTypes from './models';
