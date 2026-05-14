import type { APITypes } from '@api';
import type { ConversationFilter } from '@src/types/filters';

type GetFilteredConversationsArgs = {
  currentUser: APITypes.User.User;
  conversations: APITypes.Messages.Conversation[];
  searchQuery: string;
  activeFilter: ConversationFilter;
};

interface ConversationsViewProps {
  conversations: APITypes.Messages.Conversation[];
  searchQuery: string;
  currentUser: APITypes.User.User;
  activeConversationId?: string;
  onConversationPress?: (conversation: APITypes.Messages.Conversation) => void;
}

export type { ConversationsViewProps, GetFilteredConversationsArgs };
