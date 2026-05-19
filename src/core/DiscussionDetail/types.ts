import type { ReportTarget } from '#app/Moderation/shared.types';
import type { Dispatch, ReactNode, SetStateAction } from 'react';
import type { APIStatusValue, APITypes } from '@api';
import type { ScrollViewRef } from '@components/ScrollView/types';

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
  setThreadScrollView?: (scrollView: ScrollViewRef | null) => void;
  onThreadScroll?: (offsetY: number) => void;
};

type DiscussionDetailData = {
  bodyProps: DiscussionDetailProps | null;
};

type DiscussionDetailScreenData = {
  discussionStatus: APIStatusValue;
  bodyProps: DiscussionDetailProps | null;
  scrollView: ScrollViewRef | null;
  setScrollView: (scrollView: ScrollViewRef | null) => void;
  getScrollOffset: () => number;
  onScrollOffsetChange: (offsetY: number) => void;
  postScrollReplyId: number | null;
  clearPostScrollReply: () => void;
};

type LocalLikeState = {
  likes: number;
  liked: boolean;
} | null;

type DiscussionDetailDataArgs = {
  discussion: APITypes.Discussions.Discussion | null | undefined;
  currentUserId: number | undefined;
  id: string;
  revalidateDiscussion: () => Promise<void>;
  onReplyPosted?: (
    reply: APITypes.Discussions.DiscussionReply,
    parentReplyId: number | null,
  ) => void;
  setReportTarget: Dispatch<SetStateAction<ReportTarget>>;
  /** Scroll main detail scroll view so reply composer is visible (e.g. after tapping Reply). */
  onScrollToReplyInput?: () => void;
  /** Scroll after a new reply was posted (e.g. to show the new message). */
  onAfterReplyPosted?: () => void;
};

type ReplyThreadBranchProps = {
  reply: ThreadedReply;
  depth: number;
  discussionId: number;
  replyLikeState: ReplyLikeState;
  onReplyLike: (reply: APITypes.Discussions.DiscussionReply) => void;
  onReplyTo: (reply: APITypes.Discussions.DiscussionReply) => void;
  onReportReply: (reply: APITypes.Discussions.DiscussionReply) => void;
  onReplyChanged?: () => Promise<void>;
};

export type {
  ReplyingTo,
  ReplyLikeState,
  ThreadedReply,
  DiscussionDetailProps,
  DiscussionDetailData,
  DiscussionDetailScreenData,
  LocalLikeState,
  DiscussionDetailDataArgs,
  ReplyThreadBranchProps,
};
