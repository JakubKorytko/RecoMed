// ============ Messages API ============
import { Auth } from '@api/APIWrappers';
import bindRoutes from '@api/helpers/bindRoutes';
import type { Conversation, Message } from './models';
import type {
  SendMessageRequest,
  StartConversationRequest,
} from './models/request.types';
import type { API, PaginatedResponse } from '@api/types/internal.types';
import type { StatusResponse } from '@api/types/request.types';

// All message routes require auth
const routes = bindRoutes({
  getConversationsPage: '/messages/?page=:page&search=:search',
  getConversationById: '/messages/:conversationId/',
  getMessages: '/messages/:conversationId/messages/',
  sendMessage: '/messages/:conversationId/send_message/',
  markAsRead: '/messages/:conversationId/mark_as_read/',
  muteNotifications: '/messages/:conversationId/mute_notifications/',
  clearMessages: '/messages/:conversationId/clear_messages/',
  startConversation: '/messages/start_conversation/',
});

const transforms = {
  markAsRead: (data: StatusResponse | null) =>
    !!data && 'status' in data && data.status === 'success',
};

// All message endpoints require auth
const messagesApi = Auth({
  $getConversationsPage:
    routes.getConversationsPage.get<PaginatedResponse<Conversation>>(),

  $getConversationById: routes.getConversationById.get<Conversation>(),

  $getMessages: routes.getMessages.get<Message[]>(),

  $sendMessage: routes.sendMessage.post<SendMessageRequest, Message>(),

  $sendMessageWithFile: routes.sendMessage.post<FormData, Message>(),

  $markAsRead: routes.markAsRead.post<undefined, StatusResponse, boolean>({
    transform: transforms.markAsRead,
  }),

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
    Conversation
  >(),
}) satisfies API;

export default messagesApi;
export type * as MessagesTypes from './models';
