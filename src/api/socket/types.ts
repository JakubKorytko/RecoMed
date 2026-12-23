import type { DjangoOriginalValue } from '@api/types/internal.types';
import type { MessagesTypes } from '@api/endpoints/messages';
import type { NotificationsTypes } from '@api/endpoints/notifications';

type SocketAckStatus = 'accepted' | 'rate_limited';

type MessageSocketPayload = {
  type: 'message';
  message: MessagesTypes.Message;
};

type TypingSocketPayload = {
  type: 'typing';
  user_id: string;
  state: boolean;
};

type ConnectedSocketPayload = {
  type: 'connected';
  recent_messages: MessagesTypes.Message[];
};

type AckSocketPayload = {
  type: 'ack';
  client_id: string;
  server_id: string;
  status: SocketAckStatus;
};

type NotificationSocketPayload = {
  type: 'notification';
  notification: NotificationsTypes.Notification;
  unread_count: number;
};

type ConversationSocketPayload = {
  type: 'conversation';
};

type MalformedSocketPayload = {
  type: 'malformed';
};

type SocketPayload =
  | MessageSocketPayload
  | TypingSocketPayload
  | ConnectedSocketPayload
  | AckSocketPayload
  | NotificationSocketPayload
  | ConversationSocketPayload
  | MalformedSocketPayload;

type SocketPayloadTransformed = DjangoOriginalValue<SocketPayload>;

export type {
  MessageSocketPayload,
  TypingSocketPayload,
  ConnectedSocketPayload,
  AckSocketPayload,
  NotificationSocketPayload,
  SocketAckStatus,
  SocketPayload,
  SocketPayloadTransformed,
};
