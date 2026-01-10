// ============ Stats API ============
import { simulateAPIOperation } from '@api/helpers';
import mockUsers from '@api/user/users';
import type { API } from '@api/types';

const statsApi = {
  $getUserStats: async (
    userId: string,
  ): Promise<{
    casesContributed: number;
    discussionsStarted: number;
    totalLikes: number;
    reputation: number;
  }> => {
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

  $getCommunityStats: async (): Promise<{
    totalPhysicians: number;
    totalCases: number;
    totalDiscussions: number;
    activeToday: number;
  }> => {
    await simulateAPIOperation(400);
    return {
      totalPhysicians: 2847,
      totalCases: 12453,
      totalDiscussions: 8921,
      activeToday: 342,
    };
  },
} as const satisfies API;

export default statsApi;
