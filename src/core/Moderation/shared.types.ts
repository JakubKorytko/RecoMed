import type { APITypes } from '@api';

type BanDuration = '1w' | '2w' | '1m' | '3m' | 'permanent';

type BanUser = (
  userId: number,
  duration: BanDuration,
  options?: { reason?: string; category?: string },
) => Promise<void>;

type ReportTarget = {
  targetType: APITypes.Reports.ReportTargetType;
  targetId: number;
  targetAuthorId?: number;
} | null;

export type { BanUser, BanDuration, ReportTarget };
