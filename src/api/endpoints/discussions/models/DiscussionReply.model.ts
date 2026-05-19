import type { UserTypes } from '@api/endpoints/user';

interface DiscussionReply {
  id: number;
  author: UserTypes.User;
  likedBy?: UserTypes.User[];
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
