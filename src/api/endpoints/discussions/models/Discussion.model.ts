import type { UserTypes } from '@api/endpoints/user';
import type DiscussionReply from '@api/endpoints/discussions/models/DiscussionReply.model';
import type { DiscussionCategory } from '@api/endpoints/discussions/models/types';

interface Discussion {
  id: number;
  title: string;
  content: string;
  category: DiscussionCategory;
  author: UserTypes.User;
  participants: UserTypes.User[];
  likedBy?: UserTypes.User[];
  replies: DiscussionReply[];
  tags: string[];
  isPinned: boolean;
  isLocked: boolean;
  createdAt: string;
  updatedAt: string;
  views: number;
  likes: number;
  isEdited: boolean;
  editedAt?: string | null;
}

export default Discussion;
