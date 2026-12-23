import type { APIStatusValue, APITypes } from '@api';

type HomeWidePanel = 'feed' | 'drugLookup' | 'interactionChecker';

type HomeData = {
  refresh: { refreshing: boolean; onRefresh: () => Promise<void> };
  feed: {
    items: APITypes.Feed.FeedItem[];
    status: APIStatusValue;
    onCasePress: (caseData: APITypes.Cases.MedicalCaseListItem) => void;
    onDiscussionPress: (
      discussion: APITypes.Discussions.DiscussionListItem,
    ) => void;
  };
  stats: { community: APITypes.Stats.CommunityStats; status: APIStatusValue };
  user: {
    session: APITypes.User.UserSession | null;
    status: APIStatusValue;
    canCreateCase: boolean;
  };
  wide: {
    panel: HomeWidePanel;
    setTool: (nextPanel: HomeWidePanel) => void;
  };
  actions: {
    openDrugLookup: () => void;
    openCommunity: () => void;
    openCases: () => void;
    goToNewCase: () => void;
    goToNewDiscussion: () => void;
  };
};

export type { HomeData, HomeWidePanel };
