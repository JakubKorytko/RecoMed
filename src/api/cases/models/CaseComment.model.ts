import type { APITypes } from '@api';

interface CaseComment {
  id: number;
  author: APITypes.User.User;
  likedBy?: APITypes.User.User[];
  content: string;
  parent?: number | null;
  replyToAuthorName?: string;
  replyToExcerpt?: string;
  createdAt: string;
  likes: number;
  isAcceptedAnswer: boolean;
  isEdited: boolean;
  editedAt?: string | null;
  replies?: CaseComment[];
}

export default CaseComment;
