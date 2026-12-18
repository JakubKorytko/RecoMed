import type { Dispatch, SetStateAction } from 'react';
import type { APITypes } from '@api';

type ReplyingTo = {
  id: string;
  name: string;
  content: string;
};

type CaseCommentsProps = {
  caseData: APITypes.Cases.MedicalCaseDetail;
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
  onAccept?: (commentId: number) => void;
};

type CommentThreadProps = {
  comment: APITypes.Cases.CaseComment;
  caseAuthorId: number;
  caseId: number;
  depth?: number;
  likedComments: Record<string, boolean>;
  likeCounts: Record<string, number>;
  editingCommentId: number | null;
  editingContent: string;
  setEditingCommentId: Dispatch<SetStateAction<number | null>>;
  setEditingContent: Dispatch<SetStateAction<string>>;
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
  handleCommentLike: (commentId: string) => Promise<void>;
  handleEditComment: (commentId: number, currentContent: string) => void;
  handleDeleteComment: (commentId: number) => void;
  handleViewHistory: (commentId: number) => Promise<void>;
  onAccept?: (commentId: number) => void;
};

type CommentInputProps = {
  replyingTo: ReplyingTo | null;
  clearReplyingTo: () => void;
  onCommentPosted?: (payload: {
    commentId: number;
    comment: APITypes.Cases.CaseComment;
  }) => void;
};

export type {
  ReplyingTo,
  CaseCommentsProps,
  CommentActionsProps,
  CommentThreadProps,
  CommentInputProps,
};
