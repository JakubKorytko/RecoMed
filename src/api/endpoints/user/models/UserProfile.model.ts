import type { Specialization, UserCredential, UserRole } from './types';
import type VerificationStatus from './VerificationStatus.model';

/** GET /users/:id/, update_profile, login/register user object. */
interface UserProfile {
  id: number;
  username?: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: UserRole;
  specialization: Specialization;
  hospital: string;
  avatar: string | null;
  isOnline: boolean;
  yearsOfExperience: number;
  bio: string;
  credentials: UserCredential[];
  joinedAt: string;
  verificationStatus: VerificationStatus | null;
  isProfileComplete: boolean;
  isBannedPermanently?: boolean;
  bannedUntil?: string | null;
  bannedReason?: string;
  bannedCategory?: string;
  name: string;
  /** False on own profile; whether the current user follows this physician. */
  isFollowing: boolean;
}

export default UserProfile;
