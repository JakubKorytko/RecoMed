import type { EmptyStateProps } from '@components/EmptyState/types';
import type { ContentContextType } from '@src/context/types';

type GetEmptyStateArgs = {
  content: ContentContextType['content'];
  searchQuery: string;
  ownOnly: boolean;
  onStartDiscussion: () => void;
  onClearSearch?: () => void;
};

function getEmptyState({
  content,
  searchQuery,
  ownOnly,
  onStartDiscussion,
  onClearSearch,
}: GetEmptyStateArgs): EmptyStateProps {
  if (searchQuery) {
    return {
      icon: 'search-outline',
      title: content('discussions.noMatchesFor', searchQuery),
      description: content('discussions.tryAdjustingSearch'),
      actionLabel: onClearSearch
        ? content('discussions.clearSearch')
        : undefined,
      onAction: onClearSearch,
    };
  }

  return {
    icon: 'chatbubbles-outline',
    title: content(
      ownOnly
        ? 'discussions.noOwnDiscussions'
        : 'discussions.noDiscussionsFound',
    ),
    description: content(
      ownOnly
        ? 'discussions.noOwnDiscussionsDescription'
        : 'discussions.noDiscussionsDescription',
    ),
    actionLabel: content('discussions.startDiscussion'),
    onAction: onStartDiscussion,
  };
}

export default getEmptyState;
