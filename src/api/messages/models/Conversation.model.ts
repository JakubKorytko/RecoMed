import type { APITypes } from '@api';

interface Conversation {
  id: number;
  participants: APITypes.User.User[];
  lastMessage?: APITypes.Messages.Message;
  unreadCount: number;
  updatedAt: string;
}

export default Conversation;
