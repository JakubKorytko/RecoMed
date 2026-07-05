import type { UserTypes } from '@api/endpoints/user';

interface DiscussionReplyDeletionRecord {
  id: number;
  deletedSnapshot: Record<string, unknown>;
  author: UserTypes.UserCard;
  deleteActor: UserTypes.UserCard;
  reasonSource: string;
  createdAt: string;
}

export default DiscussionReplyDeletionRecord;
