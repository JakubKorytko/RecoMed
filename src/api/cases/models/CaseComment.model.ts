import type { APITypes } from '@api';

interface CaseComment {
  id: string;
  author: APITypes.User.User;
  content: string;
  createdAt: string;
  likes: number;
  isAcceptedAnswer: boolean;
  replies?: CaseComment[];
}

export default CaseComment;
