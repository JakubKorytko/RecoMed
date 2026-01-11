// ============ Stats API ============
import { simulateAPIOperation } from '@api/helpers';
import users from '@api/db/users';
import communityStats from '@api/db/communityStats';
import type { APITypes } from '@api';
import type { API } from '@api/internal.types';

const statsApi = {
  $getUserStats: async (userId: string): Promise<APITypes.User.UserStats> => {
    await simulateAPIOperation(300);
    const user = users.find((u) => u.id === userId);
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

  $getCommunityStats: async (): Promise<APITypes.Stats.CommunityStats> => {
    await simulateAPIOperation(400);
    return communityStats;
  },
} as const satisfies API;

export default statsApi;
export type * as StatsTypes from './models';
