import type { APITypes } from '@api';

interface Message {
  id: number;
  senderId: number;
  content: string;
  status: APITypes.Messages.MessageStatus;
  createdAt: string;
  attachments?: APITypes.Messages.MessageAttachment[];
  isOwn?: boolean;
}

export default Message;
