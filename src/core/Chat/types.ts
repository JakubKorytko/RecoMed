import type { Dispatch, SetStateAction } from 'react';
import type { APITypes } from '@api';

type UseChatActionsParams = {
  otherUser: APITypes.User.User | null;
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
  setMessages: Dispatch<SetStateAction<APITypes.Messages.Message[]>>;
  enabled?: boolean;
};

type UseChatSocketResult = {
  isConnected: boolean;
};

export type { UseChatActionsParams, UseChatSocketParams, UseChatSocketResult };
