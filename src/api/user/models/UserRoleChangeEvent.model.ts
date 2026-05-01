import type { APITypes } from '@api';

interface UserRoleChangeEvent {
  id: number;
  actor: APITypes.User.User | null;
  targetUser: APITypes.User.User | null;
  actorUsername: string;
  targetUsername: string;
  fromRole: APITypes.User.UserRole | 'moderator' | 'support_staff';
  toRole: APITypes.User.UserRole | 'moderator' | 'support_staff';
  changedAt: string;
}

export default UserRoleChangeEvent;
