import type { APITypes } from '@api';
import type {
  DiscussionCategoryFilter,
  DiscussionSortFilter,
} from '@src/types/filters';

type GetFilteredDiscussionsArgs = {
  discussions: APITypes.Discussions.Discussion[];
  activeTab: string;
  searchQuery: string;
  sortBy: DiscussionSortFilter;
};

type CommunityDiscussionsProps = {
  discussions: APITypes.Discussions.Discussion[];
  activeTab: DiscussionCategoryFilter;
  searchQuery: string;
};

export type { CommunityDiscussionsProps, GetFilteredDiscussionsArgs };
