import type { Dispatch, SetStateAction } from 'react';
import type { APIStatusValue, APITypes } from '@api';
import type { DiscussionCategoryFilter } from '@src/types/filters';

export type CommunityScreenData = {
  tabs: {
    items: { key: string; label: string; count: number | string }[];
    active: DiscussionCategoryFilter;
    onChange: Dispatch<SetStateAction<DiscussionCategoryFilter>>;
  };
  discussions: {
    items: APITypes.Discussions.DiscussionListItem[];
    status: APIStatusValue;
  };
  physicians: {
    items: APITypes.User.UserPhysicianListItem[];
    status: APIStatusValue;
    showActive: boolean;
    onPress: (physician: APITypes.User.UserPhysicianListItem) => void;
    openAll: () => void;
  };
  search: { query: string; onChange: Dispatch<SetStateAction<string>> };
  refresh: { refreshing: boolean; onRefresh: () => Promise<void> };
  openNewDiscussion: () => void;
  newDiscussions: { count: number; onDismiss: () => void };
};
