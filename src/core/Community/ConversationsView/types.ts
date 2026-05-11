import type { APITypes } from '@api';

interface ConversationsViewProps {
  conversations: APITypes.Messages.Conversation[];
  searchQuery: string;
  currentUser: APITypes.User.User;
  activeConversationId?: string;
  onConversationPress?: (conversation: APITypes.Messages.Conversation) => void;
}

export type { ConversationsViewProps };
