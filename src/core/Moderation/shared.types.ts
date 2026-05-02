type BanDuration = '1w' | '2w' | '1m' | '3m' | 'permanent';

type BanUser = (
  userId: number,
  duration: BanDuration,
  options?: { reason?: string; category?: string },
) => Promise<void>;

export type { BanUser, BanDuration };
