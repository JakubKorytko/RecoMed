// ============ Stats API ============
import bindRoutes from '@api/bindRoutes';
import type { APITypes } from '@api';
import type { API } from '@api/internal.types';

// All stats routes are public
const routes = bindRoutes({
  getUserStats: '/stats/user/:userId/',
  getCommunityStats: '/stats/community/',
});

// All stats endpoints are public (no auth required)
const statsApi = {
  $getUserStats: routes.getUserStats.get<APITypes.User.UserStats>(),

  $getCommunityStats:
    routes.getCommunityStats.get<APITypes.Stats.CommunityStats>(),
} satisfies API;

export default statsApi;
export type * as StatsTypes from './models';
