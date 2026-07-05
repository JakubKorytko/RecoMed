import type { Dispatch, SetStateAction } from 'react';
import type { APITypes, APIStatusValue } from '@api';
import type { BanUser } from './shared.types';

export type ModerationViewProps = {
  historyReports: APITypes.Reports.ContentReport[];
  historyStatus: APIStatusValue;
  refreshHistory: () => Promise<void>;
  canBan: boolean;
  canManageRoles: boolean;
  canAccessRightColumn: boolean;
  banUser: BanUser;
  busyBanTargetId: number | null;
  setBusyBanTargetId: Dispatch<SetStateAction<number | null>>;
  userSearchQuery: string;
  setUserSearchQuery: Dispatch<SetStateAction<string>>;
  users: APITypes.User.UserModerationListItem[];
  usersStatus: APIStatusValue;
  refreshUsers: () => Promise<void>;
  refreshBanEvents: () => Promise<void>;
  banEvents: APITypes.User.UserBanEvent[];
  banEventsStatus: APIStatusValue;
  isWideLayout: boolean;
};
