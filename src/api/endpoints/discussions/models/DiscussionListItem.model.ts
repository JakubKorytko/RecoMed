import type DiscussionBase from './DiscussionBase.model';
import type UserCard from '@api/endpoints/user/models/UserCard.model';

/** List and feed endpoints (matches API DiscussionListSerializer). */
interface DiscussionListItem extends DiscussionBase {
  replyCount: number;
  participantCount: number;
  participants: UserCard[];
}

export default DiscussionListItem;
