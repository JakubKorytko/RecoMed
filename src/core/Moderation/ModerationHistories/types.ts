import type { APITypes, APIStatusValue } from '@api';

type ModerationHistoriesProps = {
  canBan: boolean;
  canManageRoles: boolean;
  banEvents: APITypes.User.UserBanEvent[];
  banEventsStatus: APIStatusValue;
  roleChanges: APITypes.User.UserRoleChangeEvent[];
  roleChangesStatus: APIStatusValue;
  historyReports: APITypes.Reports.ContentReport[];
  historyStatus: APIStatusValue;
  isWideLayout?: boolean;
};

export type { ModerationHistoriesProps };
