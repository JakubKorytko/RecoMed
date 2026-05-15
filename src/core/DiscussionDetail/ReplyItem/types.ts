import type { APITypes } from '@api';

type ReplyItemProps = {
  reply: APITypes.Discussions.DiscussionReply;
  isLiked: boolean;
  likesCount: number;
  onLike: () => void;
  onReply: () => void;
  onReport: () => void;
  onReplyChanged?: () => Promise<void>;
  discussionId?: number;
  /** When this reply has nested children, sit the show/hide row closer to the card */
  hasNestedReplies?: boolean;
};

type ReplyActionsProps = {
  onLike: () => void;
  isLiked: boolean;
  likesCount: number;
  reply: APITypes.Discussions.DiscussionReply;
  onReport: () => void;
  onReply: () => void;
  handleViewHistory: () => void;
  handleDeleteReply: () => void;
  handleEditReply: (replyId: number, currentContent: string) => void;
};

export type { ReplyItemProps, ReplyActionsProps };
