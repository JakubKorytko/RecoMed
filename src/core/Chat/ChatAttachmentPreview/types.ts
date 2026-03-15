import type { APITypes } from '@api';

type ChatAttachmentPreviewProps = {
  attachment: APITypes.Messages.MessageAttachment;
  onRemove: () => void;
};

export type { ChatAttachmentPreviewProps };
