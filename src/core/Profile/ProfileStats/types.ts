import type { APITypes } from '@api';

type ProfileStatsProps = {
  stats: APITypes.User.UserStats;
};

type StatValueProps = {
  value: number;
  statKey: string;
  grouped?: boolean;
};

export type { ProfileStatsProps, StatValueProps };
