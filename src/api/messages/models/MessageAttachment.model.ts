import type { APITypes } from '@api';

interface MessageAttachment {
  id: string;
  type: APITypes.Messages.MessageAttachmentType;
  url: string;
  name: string;
}

export default MessageAttachment;
