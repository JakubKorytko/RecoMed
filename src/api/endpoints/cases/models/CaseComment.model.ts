import type { UserTypes } from '@api/endpoints/user';

interface CaseComment {
  id: number;
  author: UserTypes.User;
  likedBy?: UserTypes.User[];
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
