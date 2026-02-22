// ============ Stats API ============
import APIEndpoint from '@api/APIEndpoint.internal';
import type { APITypes } from '@api';
import type { API } from '@api/internal.types';

const statsApi = {
  $getUserStats: APIEndpoint(
    '/stats/user/:userId/',
  ).get<APITypes.User.UserStats>(),

  $getCommunityStats:
    APIEndpoint('/stats/community/').get<APITypes.Stats.CommunityStats>(),
} as const satisfies API;

export default statsApi;
export type * as StatsTypes from './models';
