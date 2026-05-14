import type { APITypes } from '@api';

interface UserRoleChangeEvent {
  id: number;
  actor: APITypes.User.User | null;
  targetUser: APITypes.User.User | null;
  actorUsername: string;
  targetUsername: string;
  fromRole: APITypes.User.UserRole;
  toRole: APITypes.User.UserRole;
  changedAt: string;
}

export default UserRoleChangeEvent;
