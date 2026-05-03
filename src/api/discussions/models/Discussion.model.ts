import type { APITypes } from '@api';

interface Discussion {
  id: number;
  title: string;
  content: string;
  category: APITypes.Discussions.DiscussionCategory;
  author: APITypes.User.User;
  participants: APITypes.User.User[];
  likedBy?: APITypes.User.User[];
  replies: APITypes.Discussions.DiscussionReply[];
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
