import type { ChatFile } from '#app/Chat/types';

type ChatAttachmentPreviewProps = {
  attachments: ChatFile[];
  onRemove: (index: number) => void;
};

export type { ChatAttachmentPreviewProps };
