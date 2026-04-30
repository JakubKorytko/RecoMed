import type { APITypes } from '@api';

type ActivityFeedProps = {
  feed: APITypes.Feed.FeedItem[];
  onCasePress: (caseData: APITypes.Cases.MedicalCase) => void;
  onDiscussionPress: (discussion: APITypes.Discussions.Discussion) => void;
  onSeeAll: () => void;
  /** When false, empty-state CTA does not route to new case. */
  canCreateCase?: boolean;
};

export type { ActivityFeedProps };
