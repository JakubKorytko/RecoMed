import type { BanUser } from '#app/Moderation/shared.types';
import type { APITypes } from '@api';

type BanUserSearchProps = {
  userSearchQuery: string;
  users: APITypes.User.User[];
  busyBanTargetId: number | null;
  setBusyBanTargetId: (id: number | null) => void;
  refreshUsers: () => Promise<void>;
  refreshBanEvents: () => Promise<void>;
  banUser: BanUser;
};

export type { BanUserSearchProps };
