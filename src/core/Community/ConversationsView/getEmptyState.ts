import type { EmptyStateProps } from '@components/EmptyState/types';
import type { ContentContextType } from '@src/context/types';
import type { ConversationFilter } from '@src/types/filters';

type GetEmptyStateArgs = {
  content: ContentContextType['content'];
  searchQuery: string;
  activeFilter: ConversationFilter;
  onFindColleagues: () => void;
  onClearSearch?: () => void;
  onShowAll: () => void;
};

function getEmptyState({
  content,
  searchQuery,
  activeFilter,
  onFindColleagues,
  onClearSearch,
  onShowAll,
}: GetEmptyStateArgs): EmptyStateProps {
  if (searchQuery) {
    return {
      icon: 'search-outline',
      title: content('chat.messages.noMatchesFor', searchQuery),
      description: content('chat.messages.tryAdjustingSearch'),
      actionLabel: onClearSearch
        ? content('chat.messages.clearSearch')
        : undefined,
      onAction: onClearSearch,
    };
  }

  if (activeFilter !== 'all') {
    const isUnread = activeFilter === 'unread';
    return {
      icon: 'chatbubbles-outline',
      title: content(
        isUnread ? 'chat.messages.noUnread' : 'chat.messages.noArchived',
      ),
      description: content(
        isUnread
          ? 'chat.messages.noUnreadDescription'
          : 'chat.messages.noArchivedDescription',
      ),
      actionLabel: content('chat.messages.showAll'),
      onAction: onShowAll,
    };
  }

  return {
    icon: 'chatbubbles-outline',
    title: content('chat.messages.noConversationsYet'),
    description: content('chat.messages.noConversationsDescription'),
    actionLabel: content('chat.messages.findColleagues'),
    onAction: onFindColleagues,
  };
}

export default getEmptyState;
