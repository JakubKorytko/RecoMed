// ============ Stats API ============
import { Auth } from '@api/APIWrappers';
import bindRoutes from '@api/helpers/bindRoutes';
import type { CommunityStats } from '@api/endpoints/stats/models';
import type { UserStats } from '@api/endpoints/user/models';
import type { API } from '@api/types/internal.types';

const routes = bindRoutes({
  getUserStats: '/stats/user/:userId/',
  getCommunityStats: '/stats/community/',
});

const statsApi = Auth({
  $getUserStats: routes.getUserStats.get<UserStats>(),

  $getCommunityStats: routes.getCommunityStats.get<CommunityStats>(),
}) satisfies API;

export default statsApi;
export type * as StatsTypes from './models';
