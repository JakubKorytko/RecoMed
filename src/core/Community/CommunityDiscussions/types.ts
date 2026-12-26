import type { APITypes } from '@api';
import type {
  DiscussionCategoryFilter,
  DiscussionSortFilter,
} from '@src/types/filters';

type CommunityDiscussionsProps = {
  discussions: APITypes.Discussions.DiscussionListItem[];
  activeTab: DiscussionCategoryFilter;
  searchQuery: string;
  sortBy: DiscussionSortFilter;
  onSortChange: (sortBy: DiscussionSortFilter) => void;
  onClearSearch?: () => void;
};

export type { CommunityDiscussionsProps };
