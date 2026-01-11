import type { APITypes } from '@api';

type DiscussionHeaderProps = {
  category: APITypes.Discussions.DiscussionCategory;
  isPinned: boolean;
};

export type { DiscussionHeaderProps };
