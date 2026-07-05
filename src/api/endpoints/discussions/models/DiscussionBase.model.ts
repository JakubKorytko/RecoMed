import type { DiscussionCategory } from './types';
import type UserCard from '@api/endpoints/user/models/UserCard.model';

interface DiscussionBase {
  id: number;
  title: string;
  content: string;
  category: DiscussionCategory;
  author: UserCard;
  tags: string[];
  isPinned: boolean;
  createdAt: string;
  views: number;
  likes: number;
}

export default DiscussionBase;
