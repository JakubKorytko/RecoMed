import type { UserTypes } from '@api/endpoints/user';

interface CaseCommentDeletionRecord {
  id: number;
  deletedSnapshot: Record<string, unknown>;
  author: UserTypes.UserCard;
  deleteActor: UserTypes.UserCard;
  reasonSource: string;
  createdAt: string;
}

export default CaseCommentDeletionRecord;
