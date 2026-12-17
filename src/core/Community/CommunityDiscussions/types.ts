import type { APITypes } from '@api';
import type {
  DiscussionCategoryFilter,
  DiscussionSortFilter,
} from '@src/types/filters';

type GetFilteredDiscussionsArgs = {
  discussions: APITypes.Discussions.DiscussionListItem[];
  activeTab: string;
  searchQuery: string;
  sortBy: DiscussionSortFilter;
};

type CommunityDiscussionsProps = {
  discussions: APITypes.Discussions.DiscussionListItem[];
  activeTab: DiscussionCategoryFilter;
  searchQuery: string;
  onClearSearch?: () => void;
};

export type { CommunityDiscussionsProps, GetFilteredDiscussionsArgs };
