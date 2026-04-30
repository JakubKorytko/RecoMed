import type { APITypes } from '@api';

// Optional values are added for physician endpoints

interface User {
  id: number;
  username?: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: APITypes.User.UserRole;
  specialization: APITypes.User.Specialization;
  hospital: string;
  avatar: string;
  isOnline: boolean;
  yearsOfExperience: number;
  bio: string;
  credentials: APITypes.User.UserCredential[];
  casesContributed: number;
  discussionsStarted: number;
  reputation: number;
  joinedAt: string;
  recentSearches: string[];
  verificationStatus: APITypes.User.VerificationStatus | null;
  followers?: number[];
  following?: number[];
  isProfileComplete: boolean;
  name: string;
}

export default User;
