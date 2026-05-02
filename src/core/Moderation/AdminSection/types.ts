import type { APIStatusValue, APITypes } from '@api';

type AdminSectionProps = {
  userSearchQuery: string;
  users: APITypes.User.User[];
  setUserSearchQuery: (query: string) => void;
  refreshUsers: () => Promise<void>;
  usersStatus: APIStatusValue;
};

export type { AdminSectionProps };
