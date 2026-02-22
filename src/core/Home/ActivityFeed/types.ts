import type { APITypes } from '@api';

type ActivityFeedProps = {
  feed: APITypes.Feed.FeedItem[];
  onCasePress: (caseData: APITypes.Cases.MedicalCase) => void;
  onDiscussionPress: (discussion: APITypes.Discussions.Discussion) => void;
};

export type { ActivityFeedProps };
