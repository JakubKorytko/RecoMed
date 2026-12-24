import type { Dispatch, SetStateAction } from 'react';
import type { APITypes } from '@api';

type ChatFile = {
  uri: string;
  name: string;
  mimeType: string;
  size: number | null;
  file: File | null;
};

type UseChatActionsParams = {
  otherUser: APITypes.User.UserCard | null;
  conversationId?: string;
  isMuted: boolean | undefined;
  attachedCount: number;
  setAttachments: Dispatch<SetStateAction<ChatFile[]>>;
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
  ChatFile,
  MessageLike,
  UseChatActionsParams,
  UseChatSocketParams,
  UseChatSocketResult,
};
