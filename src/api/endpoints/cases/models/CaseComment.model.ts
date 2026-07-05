import type UserCard from '@api/endpoints/user/models/UserCard.model';

interface CaseComment {
  id: number;
  author: UserCard;
  liked: boolean;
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
