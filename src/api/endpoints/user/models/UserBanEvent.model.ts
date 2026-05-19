import type User from './User.model';
import type { UserBanAction } from './types';

interface UserBanEvent {
  id: number;
  actor: User | null;
  targetUser: User | null;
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
