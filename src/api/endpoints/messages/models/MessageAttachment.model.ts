import type { MessageAttachmentType } from './types';

interface MessageAttachment {
  id: number;
  type: MessageAttachmentType;
  url: string;
  name: string;
  file?: string | null;
  fileName?: string;
  fileSize?: number;
  mimeType?: string;
}

export default MessageAttachment;
