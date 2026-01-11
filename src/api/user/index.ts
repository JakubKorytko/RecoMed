import { simulateAPIOperation } from '@api/helpers';
import users from '@api/db/users';
import activeSessions from '@api/db/activeSessions';
import type { API } from '@api/internal.types';
import type { ActiveSession, User } from './models';

const currentUser = users[0];

// ============ User API ============
const userApi = {
  $getCurrentUser: async (): Promise<User> => {
    await simulateAPIOperation(300);
    return currentUser;
  },

  $getUserById: async (userId: string): Promise<User | null> => {
    await simulateAPIOperation(400);
    return users.find((u) => u.id === userId) || null;
  },

  $getAllPhysicians: async (): Promise<User[]> => {
    await simulateAPIOperation(500);
    return users;
  },

  $searchPhysicians: async (query: string): Promise<User[]> => {
    await simulateAPIOperation(400);
    const lowerQuery = query.toLowerCase();
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(lowerQuery) ||
        u.specialization.toLowerCase().includes(lowerQuery) ||
        u.hospital.toLowerCase().includes(lowerQuery),
    );
  },

  $getActiveSessions: async (): Promise<ActiveSession[]> => {
    await simulateAPIOperation(400);
    return activeSessions;
  },

  $updateProfile: async (updates: Partial<User>): Promise<User> => {
    await simulateAPIOperation(600);
    return { ...currentUser, ...updates };
  },

  $getRecentSearches: async (): Promise<string[]> => {
    await simulateAPIOperation(400);
    return currentUser.recentSearches;
  },

  _currentUser: currentUser,
} as const satisfies API;

export default userApi;
export type * as UserTypes from './models';
