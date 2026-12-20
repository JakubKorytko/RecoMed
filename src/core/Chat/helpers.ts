import type { MessageLike } from '#app/Chat/types';
import type { APITypes } from '@api';
import type { Ionicon } from '@src/types/misc';

/** REST and websocket payloads can disagree on casing; normalize before render/merge. */
const normalizeMessage = (
  message: MessageLike,
  currentUserId?: number | null,
): APITypes.Messages.Message => {
  const createdAt = message.createdAt ?? message.created_at ?? '';
  const senderId = Number(message.senderId ?? message.sender_id ?? 0);
  const isOwn =
    message.isOwn ??
    message.is_own ??
    (currentUserId !== null &&
      currentUserId !== undefined &&
      senderId === Number(currentUserId));

  return {
    id: message.id,
    senderId,
    content: message.content,
    status: message.status,
    createdAt,
    ...(message.attachments ? { attachments: message.attachments } : {}),
    isOwn: Boolean(isOwn),
  };
};

const getAttachmentIcon = (
  type: APITypes.Messages.MessageAttachmentType,
): Ionicon => {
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
  incoming: MessageLike,
  currentUserId?: number | null,
) => {
  const normalized = normalizeMessage(incoming, currentUserId);
  const existingIndex = current.findIndex(
    (message) => message.id === normalized.id,
  );

  if (existingIndex === -1) {
    return [...current, normalized].sort(
      (left, right) =>
        new Date(left.createdAt).getTime() -
        new Date(right.createdAt).getTime(),
    );
  }

  const existing = current[existingIndex];
  const next = [...current];
  next[existingIndex] = normalizeMessage(
    { ...existing, ...normalized },
    currentUserId,
  );
  return next.sort(
    (left, right) =>
      new Date(left.createdAt).getTime() - new Date(right.createdAt).getTime(),
  );
};

const getOtherParticipant = (
  participants: APITypes.User.UserCard[],
  currentUserId?: number | null,
) =>
  participants.find((participant) => participant.id !== currentUserId) ??
  participants[0];

export {
  getAttachmentIcon,
  getOtherParticipant,
  normalizeMessage,
  upsertMessage,
};
