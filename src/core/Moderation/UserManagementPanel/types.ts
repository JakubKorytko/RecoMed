import type { APIStatusValue, APITypes } from '@api';
import type { BanUser } from '#app/Moderation/shared.types';

type RoleFeedbackKind = 'success' | 'error';

type RoleFeedback = {
  kind: RoleFeedbackKind;
  message: string;
} | null;

type UserManagementPanelProps = {
  canBan: boolean;
  canManageRoles: boolean;
  userSearchQuery: string;
  setUserSearchQuery: (value: string) => void;
  users: APITypes.User.UserModerationListItem[];
  usersStatus: APIStatusValue;
  busyBanTargetId: number | null;
  setBusyBanTargetId: (id: number | null) => void;
  refreshUsers: () => Promise<void>;
  refreshBanEvents: () => Promise<void>;
  refreshRoleChanges: () => Promise<void>;
  banUser: BanUser;
  isWideLayout?: boolean;
};

type UserManagementContentProps = {
  canBan: boolean;
  canManageRoles: boolean;
  userSearchQuery: string;
  setUserSearchQuery: (value: string) => void;
  users: APITypes.User.UserModerationListItem[];
  usersStatus: APIStatusValue;
  busyBanTargetId: number | null;
  banUser: BanUser;
  isWideLayout?: boolean;
  roleBusyUserId: number | null;
  roleFeedback: RoleFeedback;
  changeUserRole: (
    userId: number,
    role: APITypes.User.UserRole,
  ) => Promise<void>;
  unbanUser: (userId: number) => Promise<void>;
};

export type {
  RoleFeedback,
  RoleFeedbackKind,
  UserManagementPanelProps,
  UserManagementContentProps,
};
