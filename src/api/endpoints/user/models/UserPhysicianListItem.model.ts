import type UserListItem from './UserListItem.model';

/** GET /users/physicians/ — directory row with reputation for sorting/badge. */
interface UserPhysicianListItem extends UserListItem {
  reputation: number;
}

export default UserPhysicianListItem;
