import type { APITypes } from '@api';

interface DiscussionCardProps {
  discussion: APITypes.Discussions.DiscussionListItem;
  onPress: () => void;
}

export type { DiscussionCardProps };
