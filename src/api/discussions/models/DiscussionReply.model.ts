import type { APITypes } from '@api';

interface DiscussionReply {
  id: string;
  author: APITypes.User.User;
  content: string;
  createdAt: string;
  likes: number;
  isEdited: boolean;
}

export default DiscussionReply;
