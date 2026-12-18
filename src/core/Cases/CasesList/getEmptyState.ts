import type { EmptyStateProps } from '@components/EmptyState/types';
import type { ContentContextType } from '@src/context/types';

type GetEmptyStateArgs = {
  content: ContentContextType['content'];
  searchQuery: string;
  activeTab: string;
  activeTabLabel?: string;
  onCreateCase?: () => void;
  onClearSearch?: () => void;
  onShowAll?: () => void;
};

const NON_STATUS_TABS = ['all', 'myCases', 'doctorQueue'];

function getEmptyState({
  content,
  searchQuery,
  activeTab,
  activeTabLabel,
  onCreateCase,
  onClearSearch,
  onShowAll,
}: GetEmptyStateArgs): EmptyStateProps {
  if (searchQuery) {
    return {
      icon: 'search-outline',
      title: content('cases.noMatchesFor', searchQuery),
      description: content('cases.tryAdjustingSearch'),
      actionLabel: onClearSearch ? content('cases.clearSearch') : undefined,
      onAction: onClearSearch,
    };
  }

  if (activeTabLabel && !NON_STATUS_TABS.includes(activeTab)) {
    return {
      icon: 'folder-open-outline',
      title: content('cases.noCasesInStatus', activeTabLabel),
      description: content('cases.noCasesInStatusHint'),
      actionLabel: onShowAll ? content('cases.showAllCases') : undefined,
      onAction: onShowAll,
    };
  }

  return {
    icon: 'folder-open-outline',
    title: content('cases.noCasesFound'),
    description: content('cases.shareCaseToGetInsights'),
    actionLabel: onCreateCase ? content('cases.shareNewCase') : undefined,
    onAction: onCreateCase,
  };
}

export default getEmptyState;
