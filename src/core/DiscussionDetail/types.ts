import type { Dispatch, ReactNode, SetStateAction } from 'react';
import type { APITypes } from '@api';

type ThreadedReply = APITypes.Discussions.DiscussionReply & {
  children: ThreadedReply[];
};

type DiscussionDetailProps = {
  discussion: APITypes.Discussions.Discussion;
  threadedReplies: ThreadedReply[];
  likesCount: number;
  isLiked: boolean;
  newReply: string;
  replyingTo: { id: number; name: string; excerpt: string } | null;
  setNewReply: Dispatch<SetStateAction<string>>;
  renderReply: (reply: ThreadedReply, depth?: number) => ReactNode;
  handleLike: () => void;
  handleReply: () => void;
  setReplyingTo: Dispatch<
    SetStateAction<{ id: number; name: string; excerpt: string } | null>
  >;
  setReportTarget: Dispatch<
    SetStateAction<{
      targetType: APITypes.Reports.ReportTargetType;
      targetId: number;
      targetAuthorId?: number;
    } | null>
  >;
};

export type { ThreadedReply, DiscussionDetailProps };
