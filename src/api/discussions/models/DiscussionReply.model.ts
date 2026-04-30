import type { APITypes } from '@api';

interface DiscussionReply {
  id: number;
  author: APITypes.User.User;
  likedBy?: APITypes.User.User[];
  content: string;
  createdAt: string;
  likes: number;
  isEdited: boolean;
}

export default DiscussionReply;
