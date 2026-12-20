import type { Dispatch, SetStateAction } from 'react';
import type { APITypes, APIStatusValue } from '@api';
import type { BanUser } from './shared.types';

export type ModerationViewProps = {
  history: {
    reports: APITypes.Reports.ContentReport[];
    status: APIStatusValue;
    refresh: () => Promise<void>;
  };
  permissions: {
    canBan: boolean;
    canManageRoles: boolean;
    canAccessRightColumn: boolean;
  };
  banUser: BanUser;
  busyBan: {
    targetId: number | null;
    setTargetId: Dispatch<SetStateAction<number | null>>;
  };
  users: {
    query: string;
    setQuery: Dispatch<SetStateAction<string>>;
    items: APITypes.User.UserModerationListItem[];
    status: APIStatusValue;
    refresh: () => Promise<void>;
  };
  banEvents: {
    items: APITypes.User.UserBanEvent[];
    status: APIStatusValue;
    refresh: () => Promise<void>;
  };
  roleChanges: {
    items: APITypes.User.UserRoleChangeEvent[];
    status: APIStatusValue;
    refresh: () => Promise<void>;
  };
  isWideLayout: boolean;
};
