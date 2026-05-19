// ============ Stats API ============
import bindRoutes from '@api/helpers/bindRoutes';
import type { CommunityStats } from '@api/endpoints/stats/models';
import type { UserStats } from '@api/endpoints/user/models';
import type { API } from '@api/types/internal.types';

// All stats routes are public
const routes = bindRoutes({
  getUserStats: '/stats/user/:userId/',
  getCommunityStats: '/stats/community/',
});

// All stats endpoints are public (no auth required)
const statsApi = {
  $getUserStats: routes.getUserStats.get<UserStats>(),

  $getCommunityStats: routes.getCommunityStats.get<CommunityStats>(),
} satisfies API;

export default statsApi;
export type * as StatsTypes from './models';
