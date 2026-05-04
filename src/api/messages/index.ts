// ============ Messages API ============
import bindRoutes from '@api/bindRoutes';
import { Auth } from '@api/APIWrappers';
import type {
  SendMessageRequest,
  StartConversationRequest,
} from './models/request.types';
import type { APITypes } from '@api';
import type { API, PaginatedResponse } from '@api/internal.types';
import type { StatusResponse } from '@api/request.types';

// All message routes require auth
const routes = bindRoutes({
  getConversations: '/messages/',
  getConversationById: '/messages/:conversationId/',
  getMessages: '/messages/:conversationId/messages/',
  sendMessage: '/messages/:conversationId/send_message/',
  markAsRead: '/messages/:conversationId/mark_as_read/',
  muteNotifications: '/messages/:conversationId/mute_notifications/',
  clearMessages: '/messages/:conversationId/clear_messages/',
  startConversation: '/messages/start_conversation/',
});

const transforms = {
  getConversations: (
    data: PaginatedResponse<APITypes.Messages.Conversation> | null,
  ) => {
    if (!data) return [];
    return data.results.sort(
      (a: APITypes.Messages.Conversation, b: APITypes.Messages.Conversation) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );
  },
  markAsRead: (data: StatusResponse | null) =>
    !!data && 'status' in data && data.status === 'success',
};

// All message endpoints require auth
const messagesApi = Auth({
  $getConversations: routes.getConversations.get<
    PaginatedResponse<APITypes.Messages.Conversation>,
    APITypes.Messages.Conversation[]
  >(transforms.getConversations),

  $getConversationById:
    routes.getConversationById.get<APITypes.Messages.Conversation>(),

  $getMessages: routes.getMessages.get<APITypes.Messages.Message[]>(),

  $sendMessage: routes.sendMessage.post<
    SendMessageRequest,
    APITypes.Messages.Message
  >(),

  $markAsRead: routes.markAsRead.post<undefined, StatusResponse, boolean>(
    transforms.markAsRead,
  ),

  $muteNotifications: routes.muteNotifications.post<
    undefined,
    { status: string; isMuted: boolean; message: string }
  >(),

  $clearMessages: routes.clearMessages.post<
    undefined,
    { status: string; deleted: number; message: string }
  >(),

  $startConversation: routes.startConversation.post<
    StartConversationRequest,
    APITypes.Messages.Conversation
  >(),
}) satisfies API;

export default messagesApi;
export type * as MessagesTypes from './models';
