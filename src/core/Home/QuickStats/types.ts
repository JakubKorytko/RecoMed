import type { APITypes } from '@api';

type QuickStatsProps = {
  communityStats: APITypes.Stats.CommunityStats;
};

type StatItemProps = {
  id: string;
  value: number;
  label: string;
  withDivider: boolean;
  onPress: () => void;
};

export type { QuickStatsProps, StatItemProps };
