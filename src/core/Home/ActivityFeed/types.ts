import type { FeedItem } from '@src/types/misc';
import type { MedicalCase } from '@src/types/case';
import type { Discussion } from '@src/types/discussion';

type ActivityFeedProps = {
  feed: FeedItem[];
  onCasePress: (caseData: MedicalCase) => void;
  onDiscussionPress: (discussion: Discussion) => void;
};

export type { ActivityFeedProps };
