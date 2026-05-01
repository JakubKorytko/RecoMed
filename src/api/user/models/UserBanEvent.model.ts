import type User from './User.model';

interface UserBanEvent {
  id: number;
  actor: User | null;
  targetUser: User | null;
  actorUsername: string;
  targetUsername: string;
  action: 'banned' | 'unbanned';
  durationCode: string;
  bannedUntil: string | null;
  reason: string;
  category: string;
  createdAt: string;
}

export default UserBanEvent;
