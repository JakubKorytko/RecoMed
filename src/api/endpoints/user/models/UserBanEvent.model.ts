import type UserCard from './UserCard.model';
import type { UserBanAction } from './types';

interface UserBanEvent {
  id: number;
  actor: UserCard | null;
  targetUser: UserCard | null;
  actorUsername: string;
  targetUsername: string;
  action: UserBanAction;
  durationCode: string;
  bannedUntil: string | null;
  reason: string;
  category: string;
  createdAt: string;
}

export default UserBanEvent;
