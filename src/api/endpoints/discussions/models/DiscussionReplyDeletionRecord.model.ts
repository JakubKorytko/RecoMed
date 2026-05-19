import type { UserTypes } from '@api/endpoints/user';

interface DiscussionReplyDeletionRecord {
  id: number;
  deletedSnapshot: Record<string, unknown>;
  author: UserTypes.User;
  deleteActor: UserTypes.User;
  reasonSource: string;
  createdAt: string;
}

export default DiscussionReplyDeletionRecord;
