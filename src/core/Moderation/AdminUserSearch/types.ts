import type { APITypes } from '@api';

type AdminUserSearchProps = {
  userSearchQuery: string;
  users: APITypes.User.User[];
  changeUserRole: (
    userId: number,
    role: APITypes.User.UserRole,
  ) => Promise<void>;
  roleBusyUserId: number | null;
};

export type { AdminUserSearchProps };
