import type { APITypes } from '@api';

interface DiscussionReply {
  id: number;
  author: APITypes.User.User;
  likedBy?: APITypes.User.User[];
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
