import type {
  ConversationListPatch,
  ConversationListPatchContext,
} from './types';
import type { APITypes } from '@api';

// A sent or pushed message lists its files, while the list preview only reads a flag.
const toPreview = (message: ConversationListPatch['lastMessage']) =>
  message && {
    ...message,
    hasAttachments:
      message.hasAttachments || Boolean(message.attachments?.length),
  };

const applyConversationListPatch = (
  conversations: APITypes.Messages.Conversation[],
  patch: ConversationListPatch,
  context: ConversationListPatchContext,
): APITypes.Messages.Conversation[] => {
  const conversationId = Number(patch.conversationId);
  if (!Number.isFinite(conversationId)) {
    return conversations;
  }

  const index = conversations.findIndex((item) => item.id === conversationId);
  if (index === -1) {
    return conversations;
  }

  const current = conversations[index];
  // The API sends null for a conversation that has no messages yet.
  const lastMessage =
    toPreview(patch.lastMessage) ?? current.lastMessage ?? undefined;
  const isActive =
    context.activeConversationId !== null &&
    context.activeConversationId === patch.conversationId;

  let unreadCount = current.unreadCount;
  if (patch.unreadCount !== undefined) {
    unreadCount = patch.unreadCount;
  } else if (
    lastMessage &&
    context.currentUserId !== null &&
    context.currentUserId !== undefined
  ) {
    const isOwn =
      lastMessage.senderId === context.currentUserId ||
      Boolean(lastMessage.isOwn);
    if (isActive || isOwn) {
      unreadCount = isActive ? 0 : current.unreadCount;
    } else {
      unreadCount = current.unreadCount + 1;
    }
  }

  // Opening a chat patches the unread count and receipts, which must not move the row.
  const isNewMessage =
    lastMessage !== undefined &&
    (!current.lastMessage ||
      new Date(lastMessage.createdAt).getTime() >
        new Date(current.lastMessage.createdAt).getTime());

  const updated: APITypes.Messages.Conversation = {
    ...current,
    lastMessage,
    unreadCount,
    updatedAt: isNewMessage ? lastMessage.createdAt : current.updatedAt,
  };

  const rest = conversations.filter((_, itemIndex) => itemIndex !== index);
  return [updated, ...rest].sort(
    (left, right) =>
      new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime(),
  );
};

export default applyConversationListPatch;
