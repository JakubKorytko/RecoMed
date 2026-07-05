import type UserCard from './UserCard.model';
import type { UserRole } from './types';

/** Physician directory and search (card + role). */
interface UserListItem extends UserCard {
  role: UserRole;
}

export default UserListItem;
