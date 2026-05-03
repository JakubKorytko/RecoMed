import type { APITypes } from '@api';

type ReplyingTo = {
  id: string;
  name: string;
  content: string;
};

type CaseCommentsProps = {
  caseData: APITypes.Cases.MedicalCase;
  onReply: (
    commentId: string,
    authorName: string,
    commentContent: string,
  ) => void;
  onReport: (
    targetType: 'case_comment',
    targetId: number,
    targetAuthorId?: number,
  ) => void;
  onCommentsChanged: () => Promise<void>;
};

type CommentActionsProps = {
  comment: APITypes.Cases.CaseComment;
  handleCommentLike: (commentId: string) => Promise<void>;
  handleEditComment: (commentId: number, currentContent: string) => void;
  handleDeleteComment: (commentId: number) => void;
  likesCount: number;
  onReply: (
    commentId: string,
    authorName: string,
    commentContent: string,
  ) => void;
  onReport: (
    targetType: 'case_comment',
    targetId: number,
    targetAuthorId?: number,
  ) => void;
  isLiked: boolean;
  handleViewHistory: (commentId: number) => Promise<void>;
};

export type { ReplyingTo, CaseCommentsProps, CommentActionsProps };
