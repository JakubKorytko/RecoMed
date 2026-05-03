type Type = 'comment' | 'reply';

type CommentOrReplyEditorProps = {
  caseOrDiscussionId: number;
  editingContent: string;
  setEditingContent: (content: string) => void;
  replyOrCommentId: number | null;
  setReplyOrCommentId: (newReplyOrCommentId: number | null) => void;
  type: Type;
  onChanged?: () => Promise<void>;
};

export type { CommentOrReplyEditorProps };
