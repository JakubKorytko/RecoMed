import type { Dispatch, SetStateAction } from 'react';
import type { APIStatusValue, APITypes } from '@api';

type ChatThreadProps = {
  conversationId: string;
  onBack: () => void;
  embedded?: boolean;
};

type ChatThreadResources = {
  conversation: APITypes.Messages.Conversation | null;
  setConversation: Dispatch<
    SetStateAction<APITypes.Messages.Conversation | null>
  >;
  messages: APITypes.Messages.Message[];
  setMessages: Dispatch<SetStateAction<APITypes.Messages.Message[]>>;
  otherUser: APITypes.User.UserCard | null;
  blockingLoading: boolean;
  conversationStatus: APIStatusValue;
};

export type { ChatThreadProps, ChatThreadResources };
