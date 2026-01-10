import type { Discussion, DiscussionCategory } from '@src/types/discussion';

type SortOption = 'latest' | 'popular' | 'mostReplies';

type CommunityDiscussionsProps = {
  discussions: Discussion[];
  activeTab: DiscussionCategory;
  searchQuery: string;
};

export type { SortOption, CommunityDiscussionsProps };
