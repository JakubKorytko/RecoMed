import type { APITypes } from '@api';

type ReplyItemProps = {
  reply: APITypes.Discussions.DiscussionReply;
  isLiked: boolean;
  likesCount: number;
  onLike: () => void;
  onReply: () => void;
};

export type { ReplyItemProps };
