import type { UserTypes } from '@api/endpoints/user';

// Optional values are added for physician endpoints

interface User {
  id: number;
  username?: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: UserTypes.UserRole;
  specialization: UserTypes.Specialization;
  hospital: string;
  avatar: string;
  isOnline: boolean;
  yearsOfExperience: number;
  bio: string;
  credentials: UserTypes.UserCredential[];
  casesContributed: number;
  discussionsStarted: number;
  reputation: number;
  joinedAt: string;
  recentSearches: string[];
  verificationStatus: UserTypes.VerificationStatus | null;
  followers?: number[];
  following?: number[];
  isProfileComplete: boolean;
  isBannedPermanently?: boolean;
  bannedUntil?: string | null;
  bannedReason?: string;
  bannedCategory?: string;
  name: string;
}

export default User;
