import type { Dispatch, SetStateAction } from 'react';
import type { APIStatusValue, APITypes } from '@api';
import type { DiscussionCategoryFilter } from '@src/types/filters';

export type CommunityScreenData = {
  activeTab: DiscussionCategoryFilter;
  setActiveTab: Dispatch<SetStateAction<DiscussionCategoryFilter>>;
  discussions: APITypes.Discussions.DiscussionListItem[];
  discussionsStatus: APIStatusValue;
  physicians: APITypes.User.UserPhysicianListItem[];
  physiciansStatus: APIStatusValue;
  refreshing: boolean;
  searchQuery: string;
  setSearchQuery: Dispatch<SetStateAction<string>>;
  showActivePhysicians: boolean;
  onRefresh: () => Promise<void>;
  handlePhysicianPress: (
    physician: APITypes.User.UserPhysicianListItem,
  ) => void;
  openAllPhysicians: () => void;
  openNewDiscussion: () => void;
  tabs: { key: string; label: string; count: number }[];
};
