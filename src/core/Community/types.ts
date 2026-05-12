import type { Dispatch, SetStateAction } from 'react';
import type { APIStatusValue, APITypes } from '@api';
import type { DiscussionCategoryFilter } from '@src/types/filters';
import type { ContentMethodParams, ContentPath } from '@src/content/types';

export type CommunityScreenData = {
  content: <T extends ContentPath>(
    path: T,
    ...args: ContentMethodParams<T>
  ) => string;
  activeTab: DiscussionCategoryFilter;
  setActiveTab: Dispatch<SetStateAction<DiscussionCategoryFilter>>;
  discussions: APITypes.Discussions.Discussion[];
  discussionsStatus: APIStatusValue;
  physicians: APITypes.User.User[];
  physiciansStatus: APIStatusValue;
  refreshing: boolean;
  searchQuery: string;
  setSearchQuery: Dispatch<SetStateAction<string>>;
  showActivePhysicians: boolean;
  onRefresh: () => Promise<void>;
  handlePhysicianPress: (physician: APITypes.User.User) => void;
  openAllPhysicians: () => void;
  openNewDiscussion: () => void;
  tabs: { key: string; label: string; count: number }[];
};
