import type { MessageStatus } from './types';
import type MessageAttachment from './MessageAttachment.model';

interface Message {
  id: number;
  senderId: number;
  content: string;
  status: MessageStatus;
  createdAt: string;
  attachments?: MessageAttachment[];
  isOwn?: boolean;
}

export default Message;
