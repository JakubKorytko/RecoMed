import type { UserTypes } from '@api/endpoints/user';

interface DiscussionReplyRevision {
  id: number;
  previousContent: string;
  newContent: string;
  editor: UserTypes.UserCard;
  createdAt: string;
}

export default DiscussionReplyRevision;
