import type { APIStatusValue, APITypes } from '@api';
import type { BanUser } from '#app/Moderation/shared.types';

type BanSectionProps = {
  userSearchQuery: string;
  users: APITypes.User.User[];
  busyBanTargetId: number | null;
  setBusyBanTargetId: (id: number | null) => void;
  refreshUsers: () => Promise<void>;
  refreshBanEvents: () => Promise<void>;
  banUser: BanUser;
  setUserSearchQuery: (query: string) => void;
  banEvents: APITypes.User.UserBanEvent[] | undefined;
  banEventsStatus: APIStatusValue;
  usersStatus: APIStatusValue;
};

export type { BanSectionProps };
