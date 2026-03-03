import type { APITypes } from '@api';
import type { ConversationFilter } from '@src/types/filters';

const getFilteredConversations = ({
  currentUser,
  searchQuery,
  activeFilter,
  conversations,
}: {
  currentUser: APITypes.User.User;
  conversations: APITypes.Messages.Conversation[];
  searchQuery: string;
  activeFilter: ConversationFilter;
}) =>
  conversations.filter((conv) => {
    const otherParticipant = conv.participants.find(
      (p) => p.id !== currentUser.id,
    );
    if (!otherParticipant) return false;

    // Apply filter
    if (activeFilter === 'unread' && conv.unreadCount === 0) return false;
    // 'archived' filter would need additional state, for now we'll just show all in that case

    // Apply search
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      otherParticipant.name.toLowerCase().includes(query) ||
      conv.lastMessage?.content?.toLowerCase().includes(query)
    );
  });

export { getFilteredConversations };
