import type { APITypes } from '@api';

type DiscussionHeaderProps = {
  category: APITypes.Discussions.DiscussionCategory;
  isPinned: boolean;
  onReport: () => void;
};

export type { DiscussionHeaderProps };
