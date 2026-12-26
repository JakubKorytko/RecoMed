import type { GetFilteredConversationsArgs } from './types';

const getFilteredConversations = ({
  currentUser,
  activeFilter,
  conversations,
}: GetFilteredConversationsArgs) =>
  conversations.filter((conv) => {
    if (!conv.participants.some((p) => p.id !== currentUser.id)) return false;
    return activeFilter !== 'unread' || conv.unreadCount > 0;
  });

export { getFilteredConversations };
