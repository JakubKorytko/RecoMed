// ============ User API ============
import { Auth } from '@api/APIWrappers';
import APISessionCache from '@api/cache';
import bindRoutes from '@api/helpers/bindRoutes';
import AuthSession from '@api/helpers/authSession';
import type { API } from '@api/types/internal.types';
import type {
  ChangePasswordRequest,
  DeleteAccountRequest,
  PasswordResetConfirmRequest,
  PasswordResetRequest,
} from './models/request.types';
import type {
  UserSession,
  UserProfile,
  UserRoleMutation,
  UserBanMutation,
  UserPhysicianListItem,
  UserModerationListItem,
  UserCard,
  ActiveSession,
  PrivacySettings,
  SavedPost,
  VerificationStatus,
  VerificationEvent,
  VerificationRequest,
  VerificationSubmission,
  UserBanEvent,
  UserRoleChangeEvent,
} from './models';
import type { BanDuration } from '#app/Moderation/shared.types';
import type { UserRole } from './models/types';

const publicRoutes = {
  register: '/users/register/',
  login: '/users/login/',
  resetPasswordRequest: '/users/reset-password/',
  resetPasswordConfirm: '/users/reset-password/confirm/',
} as const;

const authRoutes = {
  getUserById: '/users/:userId/',
  getAllPhysicians: '/users/physicians/',
  searchPhysicians: '/users/search/?q=:query',
  getCurrentUser: '/users/current/',
  getActiveSessions: '/users/active_sessions/',
  privacy: '/users/privacy/',
  savedPosts: '/users/saved/',
  savedPost: '/users/saved/:targetType/:targetId/',
  verification: '/users/verification/',
  verificationRequests: '/users/verification_requests/',
  reviewVerification: '/users/:userId/review_verification/',
  verificationHistory: '/users/verification_history/',
  updateProfile: '/users/update_profile/',
  completeProfile: '/users/complete_profile/',
  profileStatus: '/users/profile_status/',
  changePassword: '/users/account/password/',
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
  register: (data: { user: UserProfile; token: string } | null) => {
    if (data?.token) {
      void AuthSession.persistAuthToken(data.token);
    }
    return data;
  },
  login: (data: { user: UserProfile; token: string } | null) => {
    if (data?.token) {
      void AuthSession.persistAuthToken(data.token);
    }
    return data;
  },
  getCurrentUser: (data: UserSession | null) => data,
  updateProfile: (data: UserProfile | null) => data,
  completeProfile: (data: UserProfile | null) => data,
};

const authApi = Auth({
  $getUserById: routes.getUserById.get<UserProfile>(),

  $getAllPhysicians: routes.getAllPhysicians.get<UserPhysicianListItem[]>(),

  $searchPhysicians: routes.searchPhysicians.get<UserModerationListItem[]>(),

  $getCurrentUser: routes.getCurrentUser.get<UserSession>({
    transform: transforms.getCurrentUser,
  }),

  $updateProfile: routes.updateProfile.patch<Partial<UserProfile>, UserProfile>(
    { transform: transforms.updateProfile },
  ),

  $completeProfile: routes.completeProfile.post<
    Partial<UserProfile>,
    UserProfile
  >({ transform: transforms.completeProfile }),

  $profileStatus: routes.profileStatus.get<{
    isProfileComplete: boolean;
    missingFields: string[];
  }>(),

  $getActiveSessions: routes.getActiveSessions.get<ActiveSession[]>(),

  $getVerification: routes.verification.get<VerificationStatus>(),
  $cancelVerification: routes.verification.delete<
    undefined,
    VerificationStatus
  >(),
  $submitVerification: routes.verification.post<
    VerificationSubmission,
    VerificationStatus
  >(),
  $getVerificationHistory:
    routes.verificationHistory.get<VerificationEvent[]>(),
  $getVerificationRequests:
    routes.verificationRequests.get<VerificationRequest[]>(),
  $reviewVerification: routes.reviewVerification.post<
    { decision: 'approve' | 'reject'; reason?: string; submittedAt: string },
    VerificationStatus
  >(),

  $getSavedPosts: routes.savedPosts.get<SavedPost[]>(),
  $savePost: routes.savedPost.post<undefined, { saved: boolean }>(),
  $unsavePost: routes.savedPost.delete<undefined, { saved: boolean }>(),

  $getPrivacy: routes.privacy.get<PrivacySettings>(),
  $updatePrivacy: routes.privacy.patch<
    Partial<PrivacySettings>,
    PrivacySettings
  >(),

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
  $getBlockedUsers: routes.blockedUsers.get<UserCard[]>(),

  $changeUserRole: routes.changeUserRole.patch<
    { role: UserRole },
    UserRoleMutation
  >(),
  $banUser: routes.banUser.patch<
    {
      duration: BanDuration;
      reason: string;
      category?: string;
    },
    UserBanMutation
  >(),
  $unbanUser: routes.unbanUser.patch<undefined, UserBanMutation>(),
  $getRoleChangeHistory: routes.roleChangeHistory.get<UserRoleChangeEvent[]>(),
  $getBanHistory: routes.banHistory.get<UserBanEvent[]>(),

  $logout: routes.logout.post<undefined, { message: string }>(),
  $changePassword: routes.changePassword.patch<
    ChangePasswordRequest,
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

const publicApi = {
  $register: routes.register.post<
    {
      username: string;
      password: string;
      passwordConfirm: string;
      email: string;
    },
    { user: UserProfile; token: string }
  >({ transform: transforms.register }),

  $login: routes.login.post<
    { username: string; password: string },
    { user: UserProfile; token: string }
  >({ transform: transforms.login }),

  $resetPasswordRequest: routes.resetPasswordRequest.post<
    PasswordResetRequest,
    { status: string }
  >(),

  $resetPasswordConfirm: routes.resetPasswordConfirm.post<
    PasswordResetConfirmRequest,
    { status: string }
  >(),
};

const logoutAndClearSession = async (
  args: Parameters<typeof authApi.$logout>[0],
  options?: RequestInit,
) => {
  const response = await authApi.$logout(args, options);
  await AuthSession.clearAuthToken();
  APISessionCache.clearSessionCache();
  return response;
};

const userApi = {
  ...authApi,
  $logout: logoutAndClearSession,
  ...publicApi,
} as const satisfies API;

export default userApi;
export type * as UserTypes from './models';
