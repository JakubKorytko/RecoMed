import type { APITypes } from '@api';

interface CaseComment {
  id: number;
  author: APITypes.User.User;
  likedBy?: APITypes.User.User[];
  content: string;
  createdAt: string;
  likes: number;
  isAcceptedAnswer: boolean;
  replies?: CaseComment[];
}

export default CaseComment;
