import type { DjangoOriginalValue } from '@api/internal.types';
import type { APITypes } from '@api';

type SocketAckStatus = 'accepted' | 'rate_limited';

type MessageSocketPayload = {
  type: 'message';
  message: APITypes.Messages.Message;
};

type TypingSocketPayload = {
  type: 'typing';
  user_id: string;
  state: boolean;
};

type ConnectedSocketPayload = {
  type: 'connected';
  recent_messages: APITypes.Messages.Message[];
};

type AckSocketPayload = {
  type: 'ack';
  client_id: string;
  server_id: string;
  status: SocketAckStatus;
};

type NotificationSocketPayload = {
  type: 'notification';
  notification: APITypes.Notifications.Notification;
  unread_count: number;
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
