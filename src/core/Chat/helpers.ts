import type { APITypes } from '@api';
import type { Ionicons } from '@expo/vector-icons';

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

const upsertMessage = (
  current: APITypes.Messages.Message[],
  incoming: APITypes.Messages.Message,
) => {
  const existingIndex = current.findIndex(
    (message) => message.id === incoming.id,
  );

  if (existingIndex === -1) {
    return [...current, incoming].sort(
      (left, right) =>
        new Date(left.createdAt).getTime() -
        new Date(right.createdAt).getTime(),
    );
  }

  const next = [...current];
  next[existingIndex] = {
    ...next[existingIndex],
    ...incoming,
    isOwn: Boolean(next[existingIndex]?.isOwn || incoming.isOwn),
  };
  return next.sort(
    (left, right) =>
      new Date(left.createdAt).getTime() - new Date(right.createdAt).getTime(),
  );
};

const getOtherParticipant = (
  participants: APITypes.User.User[],
  currentUserId?: number | null,
) =>
  participants.find((participant) => participant.id !== currentUserId) ??
  participants[0] ??
  null;

export { getAttachmentIcon, getOtherParticipant, upsertMessage };
