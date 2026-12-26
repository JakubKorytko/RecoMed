import type { Dispatch, SetStateAction } from 'react';
import type { APIStatusValue, APITypes } from '@api';
import type {
  DiscussionCategoryFilter,
  DiscussionSortFilter,
} from '@src/types/filters';

export type CommunityScreenData = {
  tabs: {
    items: { key: string; label: string; count: number | string }[];
    active: DiscussionCategoryFilter;
    onChange: Dispatch<SetStateAction<DiscussionCategoryFilter>>;
  };
  discussions: {
    items: APITypes.Discussions.DiscussionListItem[];
    status: APIStatusValue;
    sortBy: DiscussionSortFilter;
    onSortChange: (sortBy: DiscussionSortFilter) => void;
    onEndReached: () => void;
  };
  popularTags: string[];
  physicians: {
    items: APITypes.User.UserPhysicianListItem[];
    status: APIStatusValue;
    onPress: (physician: APITypes.User.UserPhysicianListItem) => void;
    openAll: () => void;
  };
  search: { query: string; onChange: Dispatch<SetStateAction<string>> };
  refresh: { refreshing: boolean; onRefresh: () => Promise<void> };
  openNewDiscussion: () => void;
  newDiscussions: { count: number; onDismiss: () => void };
};
