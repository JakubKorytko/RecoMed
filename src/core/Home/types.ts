import type { APIStatusValue, APITypes } from '@api';

type HomeWidePanel = 'feed' | 'drugLookup' | 'interactionChecker';

type HomeData = {
  refreshing: boolean;
  onRefresh: () => Promise<void>;
  feed: APITypes.Feed.FeedItem[];
  feedStatus: APIStatusValue;
  communityStats: APITypes.Stats.CommunityStats;
  statsStatus: APIStatusValue;
  safeUser: APITypes.User.UserSession | null;
  userStatus: APIStatusValue;
  userCanCreateCase: boolean;
  widePanel: HomeWidePanel;
  setWideTool: (nextPanel: HomeWidePanel) => void;
  openDrugLookup: () => void;
  openCommunity: () => void;
  goToNewCase: () => void;
  goToNewDiscussion: () => void;
  handleCasePress: (caseData: APITypes.Cases.MedicalCaseListItem) => void;
  handleDiscussionPress: (
    discussion: APITypes.Discussions.DiscussionListItem,
  ) => void;
};

export type { HomeData, HomeWidePanel };
