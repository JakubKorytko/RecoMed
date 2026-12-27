import type { Specialization, UserRole } from './types';

/** GET /users/current/ - session bootstrap (DataBank, AuthGate). */
interface UserSession {
  id: number;
  username?: string;
  email: string;
  firstName?: string;
  lastName?: string;
  name: string;
  role: UserRole;
  specialization: Specialization;
  hospital: string;
  avatar: string | null;
  isOnline: boolean;
  isProfileComplete: boolean;
  /** Set by the demo for an account whose recovery code was not typed back. */
  needsRecoveryCode?: boolean;
}

export default UserSession;
