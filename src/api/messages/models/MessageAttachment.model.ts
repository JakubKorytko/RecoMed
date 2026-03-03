import type { APITypes } from '@api';

interface MessageAttachment {
  id: number;
  type: APITypes.Messages.MessageAttachmentType;
  url: string;
  name: string;
}

export default MessageAttachment;
