import type { APITypes } from '@api';

interface ConversationsViewProps {
  conversations: APITypes.Messages.Conversation[];
  searchQuery: string;
  currentUser: APITypes.User.User;
}

export type { ConversationsViewProps };
