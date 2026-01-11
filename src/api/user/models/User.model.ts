import type { APITypes } from '@api';

interface User {
  id: string;
  name: string;
  email: string;
  role: APITypes.User.UserRole;
  specialization: APITypes.User.Specialization;
  recentSearches: string[];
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
  verificationStatus: APITypes.User.VerificationStatus | null;
}

export default User;
