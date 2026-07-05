import type UserListItem from './UserListItem.model';

/** GET /users/search/ — moderation user search with ban state. */
interface UserModerationListItem extends UserListItem {
  isBannedPermanently: boolean;
  bannedUntil: string | null;
  bannedReason?: string;
  bannedCategory?: string;
}

export default UserModerationListItem;
