import APIEndpoint from '@api/APIEndpoint.internal';
import type { API } from '@api/internal.types';
import type { User } from './models';
import type { APITypes } from '@api';

// Cache current user
let cachedCurrentUser: User | null = null;

// ============ User API ============
const userApi = {
  $getCurrentUser: APIEndpoint('/users/current/').get<APITypes.User.User>(
    (data) => {
      cachedCurrentUser = data;
      return data;
    },
  ),

  $getUserById: APIEndpoint('/users/:userId/').get<APITypes.User.User>(),

  $getAllPhysicians:
    APIEndpoint('/users/physicians/').get<APITypes.User.User[]>(),

  $searchPhysicians: APIEndpoint('/users/search/?q=:query').get<
    APITypes.User.User[]
  >(),

  $getActiveSessions: APIEndpoint('/users/active_sessions/').get<
    APITypes.User.ActiveSession[]
  >(),

  $updateProfile: APIEndpoint('/users/update_profile/').patch<
    Partial<User>,
    APITypes.User.User
  >((data) => {
    cachedCurrentUser = data;
    return data;
  }),

  $getRecentSearches: APIEndpoint('/users/recent_searches/').get<string[]>(),

  get _currentUser() {
    return cachedCurrentUser;
  },
} as const satisfies API;

export default userApi;
export type * as UserTypes from './models';
