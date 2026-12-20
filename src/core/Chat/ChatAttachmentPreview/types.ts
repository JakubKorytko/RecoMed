import type { ChatFile } from '#app/Chat/types';

type ChatAttachmentPreviewProps = {
  attachment: ChatFile;
  onRemove: () => void;
};

export type { ChatAttachmentPreviewProps };
