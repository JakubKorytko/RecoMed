import type { UserTypes } from '@api/endpoints/user';

interface CaseCommentDeletionRecord {
  id: number;
  deletedSnapshot: Record<string, unknown>;
  author: UserTypes.User;
  deleteActor: UserTypes.User;
  reasonSource: string;
  createdAt: string;
}

export default CaseCommentDeletionRecord;
