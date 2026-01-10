import type { Conversation } from '@src/types/message';
import type { User } from '@src/types/user';

const getFilteredConversations = ({
  currentUser,
  searchQuery,
  activeFilter,
  conversations,
}: {
  currentUser: User;
  conversations: Conversation[];
  searchQuery: string;
  activeFilter: 'all' | 'unread' | 'archived';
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
      conv.lastMessage.content.toLowerCase().includes(query)
    );
  });

export { getFilteredConversations };
