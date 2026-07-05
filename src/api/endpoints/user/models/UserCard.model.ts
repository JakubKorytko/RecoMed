import type { Specialization } from './types';

/** Nested author / participant (matches API UserCardSerializer). */
interface UserCard {
  id: number;
  name: string;
  specialization: Specialization;
  hospital: string;
  avatar: string | null;
  isOnline: boolean;
}

export default UserCard;
