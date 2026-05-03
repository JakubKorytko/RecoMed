import type { APITypes } from '@api';

interface CaseCommentRevision {
  id: number;
  previousContent: string;
  newContent: string;
  editor: APITypes.User.User;
  createdAt: string;
}

export default CaseCommentRevision;
