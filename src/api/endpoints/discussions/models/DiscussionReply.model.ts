import type UserCard from '@api/endpoints/user/models/UserCard.model';

interface DiscussionReply {
  id: number;
  author: UserCard;
  liked: boolean;
  content: string;
  parent?: number | null;
  replyToAuthorName?: string;
  replyToExcerpt?: string;
  createdAt: string;
  likes: number;
  isEdited: boolean;
  editedAt?: string | null;
}

export default DiscussionReply;
