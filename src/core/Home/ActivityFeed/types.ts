import type { APITypes } from '@api';

type ActivityFeedProps = {
  feed: APITypes.Feed.FeedItem[];
  onCasePress: (caseData: APITypes.Cases.MedicalCaseListItem) => void;
  onDiscussionPress: (
    discussion: APITypes.Discussions.DiscussionListItem,
  ) => void;
  onSeeAllCases: () => void;
  onSeeAllDiscussions: () => void;
  /** When false, empty-state CTA does not route to a new case. */
  canCreateCase?: boolean;
};

export type { ActivityFeedProps };
