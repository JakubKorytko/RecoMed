import type { ReportTarget } from '#app/Moderation/shared.types';
import type { Dispatch, ReactNode, SetStateAction } from 'react';
import type { APITypes } from '@api';

type ReplyingTo = {
  id: number;
  name: string;
  excerpt: string;
};

type ReplyLikeState = Record<number, { likes: number; liked: boolean }>;

type ThreadedReply = APITypes.Discussions.DiscussionReply & {
  children: ThreadedReply[];
};

type DiscussionDetailProps = {
  discussion: APITypes.Discussions.Discussion;
  threadedReplies: ThreadedReply[];
  likesCount: number;
  isLiked: boolean;
  newReply: string;
  replyingTo: ReplyingTo | null;
  setNewReply: Dispatch<SetStateAction<string>>;
  renderReply: (reply: ThreadedReply, depth?: number) => ReactNode;
  handleLike: () => Promise<void>;
  handleReply: () => Promise<void>;
  setReplyingTo: Dispatch<SetStateAction<ReplyingTo | null>>;
  setReportTarget: Dispatch<SetStateAction<ReportTarget>>;
};

type DiscussionDetailData = {
  bodyProps: DiscussionDetailProps | null;
};

type LocalLikeState = {
  likes: number;
  liked: boolean;
} | null;

type DiscussionDetailDataArgs = {
  discussion: APITypes.Discussions.Discussion | null | undefined;
  currentUserId: number | undefined;
  id: string;
  refreshDiscussion: () => Promise<void>;
  setReportTarget: Dispatch<SetStateAction<ReportTarget>>;
};

export type {
  ReplyingTo,
  ReplyLikeState,
  ThreadedReply,
  DiscussionDetailProps,
  DiscussionDetailData,
  LocalLikeState,
  DiscussionDetailDataArgs,
};
