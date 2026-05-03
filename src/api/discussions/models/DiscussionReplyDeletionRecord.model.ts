import type { APITypes } from '@api';

interface DiscussionReplyDeletionRecord {
  id: number;
  deletedSnapshot: Record<string, unknown>;
  author: APITypes.User.User;
  deleteActor: APITypes.User.User;
  reasonSource: string;
  createdAt: string;
}

export default DiscussionReplyDeletionRecord;
