import { simulateAPIOperation } from '@api/helpers';
import mockUsers from './users';
import mockedActiveSessions from './activeSessions';
import type { API } from '@api/types';
import type { ActiveSession, User } from '@src/types/user';

const currentUser = mockUsers[0];

// ============ User API ============
const userApi = {
  $getCurrentUser: async (): Promise<User> => {
    await simulateAPIOperation(300);
    return currentUser;
  },

  $getUserById: async (userId: string): Promise<User | null> => {
    await simulateAPIOperation(400);
    return mockUsers.find((u) => u.id === userId) || null;
  },

  $getAllPhysicians: async (): Promise<User[]> => {
    await simulateAPIOperation(500);
    return mockUsers;
  },

  $searchPhysicians: async (query: string): Promise<User[]> => {
    await simulateAPIOperation(400);
    const lowerQuery = query.toLowerCase();
    return mockUsers.filter(
      (u) =>
        u.name.toLowerCase().includes(lowerQuery) ||
        u.specialization.toLowerCase().includes(lowerQuery) ||
        u.hospital.toLowerCase().includes(lowerQuery),
    );
  },

  $getActiveSessions: async (): Promise<ActiveSession[]> => {
    await simulateAPIOperation(400);
    return mockedActiveSessions;
  },

  $updateProfile: async (updates: Partial<User>): Promise<User> => {
    await simulateAPIOperation(600);
    return { ...currentUser, ...updates };
  },

  _currentUser: currentUser,
} as const satisfies API;

export default userApi;
