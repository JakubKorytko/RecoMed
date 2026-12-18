import type { APITypes } from '@api';
import type { ConversationFilter } from '@src/types/filters';

type GetFilteredConversationsArgs = {
  currentUser: APITypes.User.UserSession;
  conversations: APITypes.Messages.Conversation[];
  searchQuery: string;
  activeFilter: ConversationFilter;
};

interface ConversationsViewProps {
  conversations: APITypes.Messages.Conversation[];
  searchQuery: string;
  currentUser: APITypes.User.UserSession;
  activeConversationId?: string;
  onClearSearch?: () => void;
  onConversationPress?: (conversation: APITypes.Messages.Conversation) => void;
}

export type { ConversationsViewProps, GetFilteredConversationsArgs };
