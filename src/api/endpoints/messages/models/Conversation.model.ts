import type { UserTypes } from '@api/endpoints/user';
import type Message from './Message.model';

interface Conversation {
  id: number;
  participants: UserTypes.User[];
  lastMessage?: Message;
  unreadCount: number;
  updatedAt: string;
  isMuted?: boolean;
}

export default Conversation;
