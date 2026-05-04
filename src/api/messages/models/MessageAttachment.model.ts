import type { APITypes } from '@api';

interface MessageAttachment {
  id: number;
  type: APITypes.Messages.MessageAttachmentType;
  url: string;
  name: string;
  file?: string | null;
  fileName?: string;
  fileSize?: number;
  mimeType?: string;
}

export default MessageAttachment;
