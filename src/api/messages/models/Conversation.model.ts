import type { APITypes } from '@api';

interface Conversation {
  id: string;
  participants: APITypes.User.User[];
  lastMessage: APITypes.Messages.Message;
  unreadCount: number;
  updatedAt: string;
}

export default Conversation;
