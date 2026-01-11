import type { APITypes } from '@api';
import type { DiscussionCategoryFilter } from '@src/types/filters';

type CommunityDiscussionsProps = {
  discussions: APITypes.Discussions.Discussion[];
  activeTab: DiscussionCategoryFilter;
  searchQuery: string;
};

export type { CommunityDiscussionsProps };
