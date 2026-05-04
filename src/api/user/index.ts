// ============ User API ============
import bindRoutes from '@api/bindRoutes';
import { Auth } from '@api/APIWrappers';
import Storage from '@src/Storage';
import type { API } from '@api/internal.types';
import type {
  ChangePasswordRequest,
  DeleteAccountRequest,
  PasswordResetConfirmRequest,
  PasswordResetRequest,
} from './models/request.types';
import type { User } from './models';
import type { APITypes } from '@api';

// Cache current user
let cachedCurrentUser: User | null = null;

const publicRoutes = {
  register: '/users/register/',
  login: '/users/login/',
  getUserById: '/users/:userId/',
  getAllPhysicians: '/users/physicians/',
  searchPhysicians: '/users/search/?q=:query',
} as const;

const authRoutes = {
  getCurrentUser: '/users/current/',
  getActiveSessions: '/users/active_sessions/',
  updateProfile: '/users/update_profile/',
  completeProfile: '/users/complete_profile/',
  profileStatus: '/users/profile_status/',
  changePassword: '/users/account/password/',
  resetPasswordRequest: '/users/reset-password/',
  resetPasswordConfirm: '/users/reset-password/confirm/',
  deleteAccount: '/users/account/',
  createWebSocketTicket: '/users/ws-ticket/',
  toggleFollow: '/users/:userId/toggle_follow/',
  blockUser: '/users/:userId/block_user/',
  unblockUser: '/users/:userId/block_user/',
  blockedUsers: '/users/blocked_users/',
  changeUserRole: '/users/:userId/change_role/',
  banUser: '/users/:userId/ban_user/',
  unbanUser: '/users/:userId/unban_user/',
  banHistory: '/users/ban_history/',
  roleChangeHistory: '/users/role_change_history/',
  getRecentSearches: '/users/recent_searches/',
  removeRecentSearch: '/users/recent_searches/?query=:query',
  logout: '/users/logout/',
} as const;

const routes = bindRoutes({
  ...publicRoutes,
  ...authRoutes,
});

const transforms = {
  register: (data: { user: APITypes.User.User; token: string } | null) => {
    if (data?.user) {
      cachedCurrentUser = data.user;
    }
    if (data?.token) {
      void Storage.setItem(Storage.keys.authToken, data.token);
    }
    return data;
  },
  login: (data: { user: APITypes.User.User; token: string } | null) => {
    if (data?.user) {
      cachedCurrentUser = data.user;
    }
    if (data?.token) {
      void Storage.setItem(Storage.keys.authToken, data.token);
    }
    return data;
  },
  getCurrentUser: (data: APITypes.User.User | null) => {
    if (data) cachedCurrentUser = data;
    return data;
  },
  updateProfile: (data: APITypes.User.User | null) => {
    if (data) cachedCurrentUser = data;
    return data;
  },
  completeProfile: (data: APITypes.User.User | null) => {
    if (data) cachedCurrentUser = data;
    return data;
  },
};

// Auth required endpoints
const authApi = Auth({
  $getCurrentUser: routes.getCurrentUser.get<APITypes.User.User>(
    transforms.getCurrentUser,
  ),

  $updateProfile: routes.updateProfile.patch<Partial<User>, APITypes.User.User>(
    transforms.updateProfile,
  ),

  $completeProfile: routes.completeProfile.post<
    Partial<User>,
    APITypes.User.User
  >(transforms.completeProfile),

  $profileStatus: routes.profileStatus.get<{
    isProfileComplete: boolean;
    missingFields: string[];
  }>(),

  $getActiveSessions:
    routes.getActiveSessions.get<APITypes.User.ActiveSession[]>(),

  $getRecentSearches: routes.getRecentSearches.get<string[]>(),
  $saveRecentSearch: routes.getRecentSearches.post<
    { query: string },
    string[]
  >(),
  $removeRecentSearch: routes.removeRecentSearch.delete<undefined, string[]>(),
  $clearRecentSearches: routes.getRecentSearches.delete<undefined, string[]>(),

  $toggleFollow: routes.toggleFollow.post<
    undefined,
    { following: boolean; targetId: number }
  >(),
  $blockUser: routes.blockUser.post<
    undefined,
    { blocked: boolean; targetId: number; created: boolean }
  >(),
  $unblockUser: routes.unblockUser.delete<
    undefined,
    { blocked: boolean; targetId: number; removed: boolean }
  >(),
  $getBlockedUsers: routes.blockedUsers.get<APITypes.User.User[]>(),

  $changeUserRole: routes.changeUserRole.patch<
    { role: APITypes.User.UserRole | 'moderator' | 'support_staff' },
    APITypes.User.User
  >(),
  $banUser: routes.banUser.patch<
    {
      duration: '1w' | '2w' | '1m' | '3m' | 'permanent';
      reason: string;
      category?: string;
    },
    APITypes.User.User
  >(),
  $unbanUser: routes.unbanUser.patch<undefined, APITypes.User.User>(),
  $getRoleChangeHistory:
    routes.roleChangeHistory.get<APITypes.User.UserRoleChangeEvent[]>(),
  $getBanHistory: routes.banHistory.get<APITypes.User.UserBanEvent[]>(),

  $logout: routes.logout.post<undefined, { message: string }>(),
  $changePassword: routes.changePassword.patch<
    ChangePasswordRequest,
    { status: string }
  >(),
  $resetPasswordRequest: routes.resetPasswordRequest.post<
    PasswordResetRequest,
    { status: string }
  >(),
  $resetPasswordConfirm: routes.resetPasswordConfirm.post<
    PasswordResetConfirmRequest,
    { status: string }
  >(),
  $deleteAccount: routes.deleteAccount.delete<
    DeleteAccountRequest,
    { status: string }
  >(),
  $createWebSocketTicket: routes.createWebSocketTicket.post<
    undefined,
    { ticket: string; expiresAt: string }
  >(),
}) satisfies API;

// Public endpoints (no auth required)
const publicApi = {
  $register: routes.register.post<
    {
      username: string;
      password: string;
      passwordConfirm: string;
      email: string;
    },
    { user: APITypes.User.User; token: string }
  >(transforms.register),

  $login: routes.login.post<
    { username: string; password: string },
    { user: APITypes.User.User; token: string }
  >(transforms.login),

  $getUserById: routes.getUserById.get<APITypes.User.User>(),

  $getAllPhysicians: routes.getAllPhysicians.get<APITypes.User.User[]>(),

  $searchPhysicians: routes.searchPhysicians.get<APITypes.User.User[]>(),
};

const logoutAndClearSession = async (
  args: Parameters<typeof authApi.$logout>[0],
  options?: RequestInit,
) => {
  const response = await authApi.$logout(args, options);
  cachedCurrentUser = null;
  void Storage.removeItem(Storage.keys.authToken);
  return response;
};

const userApi = {
  ...authApi,
  $logout: logoutAndClearSession,
  ...publicApi,

  get _currentUser() {
    return cachedCurrentUser;
  },
} as const satisfies API;

export default userApi;
export type * as UserTypes from './models';
