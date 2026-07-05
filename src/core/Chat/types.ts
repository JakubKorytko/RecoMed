import type { Dispatch, SetStateAction } from 'react';
import type { APITypes } from '@api';

type UseChatActionsParams = {
  otherUser: APITypes.User.UserCard | null;
  conversationId?: string;
  setAttachment: Dispatch<
    SetStateAction<APITypes.Messages.MessageAttachment | null>
  >;
  setMessages: Dispatch<SetStateAction<APITypes.Messages.Message[]>>;
  setConversation: Dispatch<
    SetStateAction<APITypes.Messages.Conversation | null>
  >;
};

type UseChatSocketParams = {
  conversationId?: string;
  currentUserId?: number | null;
  setMessages: Dispatch<SetStateAction<APITypes.Messages.Message[]>>;
  enabled?: boolean;
};

type UseChatSocketResult = {
  isConnected: boolean;
};

type MessageLike = {
  id: number;
  content: string;
  status: APITypes.Messages.Message['status'];
  createdAt?: string;
  created_at?: string;
  senderId?: number | string;
  sender_id?: number | string;
  isOwn?: boolean;
  is_own?: boolean;
  attachments?: APITypes.Messages.Message['attachments'];
};

export type {
  MessageLike,
  UseChatActionsParams,
  UseChatSocketParams,
  UseChatSocketResult,
};
