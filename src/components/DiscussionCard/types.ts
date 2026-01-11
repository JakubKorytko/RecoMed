import type { APITypes } from '@api';

interface DiscussionCardProps {
  discussion: APITypes.Discussions.Discussion;
  onPress: () => void;
}

export type { DiscussionCardProps };
