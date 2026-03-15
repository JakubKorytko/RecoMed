import type { Ionicons } from '@expo/vector-icons';
import type { APITypes } from '@api';

const getAttachmentIcon = (
  type: APITypes.Messages.MessageAttachmentType,
): keyof typeof Ionicons.glyphMap => {
  switch (type) {
    case 'image':
      return 'image';
    case 'document':
      return 'document-text';
    case 'caseReference':
      return 'folder-open';
    default:
      return 'attach';
  }
};

export { getAttachmentIcon };
