// ============ Stats API ============
import { simulateAPIOperation } from '@api/helpers';
import mockUsers from '@api/user/users';
import mockCommunityStats from './data';
import type { API } from '@api/types';
import type { UserStats, CommunityStats } from '@src/types/misc';

const statsApi = {
  $getUserStats: async (userId: string): Promise<UserStats> => {
    await simulateAPIOperation(300);
    const user = mockUsers.find((u) => u.id === userId);
    if (!user) {
      return {
        casesContributed: 0,
        discussionsStarted: 0,
        totalLikes: 0,
        reputation: 0,
      };
    }
    return {
      casesContributed: user.casesContributed,
      discussionsStarted: user.discussionsStarted,
      totalLikes: user.reputation * 2,
      reputation: user.reputation,
    };
  },

  $getCommunityStats: async (): Promise<CommunityStats> => {
    await simulateAPIOperation(400);
    return mockCommunityStats;
  },
} as const satisfies API;

export default statsApi;
