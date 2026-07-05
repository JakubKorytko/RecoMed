import type { UserTypes } from '@api/endpoints/user';

interface UserRoleChangeEvent {
  id: number;
  actor: UserTypes.UserCard | null;
  targetUser: UserTypes.UserCard | null;
  actorUsername: string;
  targetUsername: string;
  fromRole: UserTypes.UserRole;
  toRole: UserTypes.UserRole;
  changedAt: string;
}

export default UserRoleChangeEvent;
