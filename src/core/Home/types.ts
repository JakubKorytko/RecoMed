import type { APIStatusValue, APITypes } from '@api';

export type HomeData = {
  refreshing: boolean;
  onRefresh: () => Promise<void>;
  feed: APITypes.Feed.FeedItem[];
  feedStatus: APIStatusValue;
  communityStats: APITypes.Stats.CommunityStats;
  statsStatus: APIStatusValue;
  safeUser: APITypes.User.User | null;
  userStatus: APIStatusValue;
  userCanCreateCase: boolean;
  widePanel: 'feed' | 'drugLookup' | 'interactionChecker';
  setWideTool: (
    nextPanel: 'feed' | 'drugLookup' | 'interactionChecker',
  ) => void;
  openDrugLookup: () => void;
  openCommunity: () => void;
  goToNewCase: () => void;
  goToNewDiscussion: () => void;
  handleCasePress: (caseData: APITypes.Cases.MedicalCase) => void;
  handleDiscussionPress: (discussion: APITypes.Discussions.Discussion) => void;
};
