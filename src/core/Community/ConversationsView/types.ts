import type { Conversation } from '@src/types/message';
import type { User } from '@src/types/user';

interface ConversationsViewProps {
  conversations: Conversation[];
  searchQuery: string;
  currentUser: User;
}

export type { ConversationsViewProps };
