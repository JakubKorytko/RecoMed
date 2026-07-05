import type { UserTypes } from '@api/endpoints/user';
import type ConversationLastMessage from './ConversationLastMessage.model';

interface Conversation {
  id: number;
  participants: UserTypes.UserCard[];
  lastMessage?: ConversationLastMessage;
  unreadCount: number;
  updatedAt: string;
  isMuted?: boolean;
}

export default Conversation;
