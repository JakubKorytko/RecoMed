import type DiscussionBase from './DiscussionBase.model';
import type DiscussionReply from './DiscussionReply.model';
import type UserCard from '@api/endpoints/user/models/UserCard.model';

/** Discussion detail and mutations (matches API DiscussionSerializer). */
interface DiscussionDetail extends DiscussionBase {
  participants: UserCard[];
  replies: DiscussionReply[];
  liked: boolean;
  isLocked: boolean;
  updatedAt: string;
  isEdited: boolean;
  editedAt?: string | null;
}

export default DiscussionDetail;
