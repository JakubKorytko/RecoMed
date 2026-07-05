import type { APITypes, APIStatusValue } from '@api';

type BlockedUsersViewProps = {
  blockedUsers: APITypes.User.UserCard[];
  status: APIStatusValue;
  onUnblock: (userId: number) => void;
};

export type { BlockedUsersViewProps };
