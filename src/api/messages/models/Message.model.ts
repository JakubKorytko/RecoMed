import type { APITypes } from '@api';

interface Message {
  id: string;
  senderId: string;
  content: string;
  status: APITypes.Messages.MessageStatus;
  createdAt: string;
  attachments?: APITypes.Messages.MessageAttachment[];
}

export default Message;
