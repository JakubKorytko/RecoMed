import type { BanUser } from '#app/Moderation/shared.types';

type OpenReportsProps = {
  refreshHistory: () => Promise<void>;
  canBan: boolean;
  banUser: BanUser;
  busyBanTargetId: number | null;
};

export type { OpenReportsProps };
