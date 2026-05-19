import type { UserTypes } from '@api/endpoints/user';

interface UserRoleChangeEvent {
  id: number;
  actor: UserTypes.User | null;
  targetUser: UserTypes.User | null;
  actorUsername: string;
  targetUsername: string;
  fromRole: UserTypes.UserRole;
  toRole: UserTypes.UserRole;
  changedAt: string;
}

export default UserRoleChangeEvent;
