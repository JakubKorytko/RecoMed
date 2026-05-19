import type { UserTypes } from '@api/endpoints/user';

interface CaseCommentRevision {
  id: number;
  previousContent: string;
  newContent: string;
  editor: UserTypes.User;
  createdAt: string;
}

export default CaseCommentRevision;
