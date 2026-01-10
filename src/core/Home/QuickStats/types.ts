type CommunityStats = {
  totalCases: number;
  totalDiscussions: number;
  totalPhysicians: number;
};

type QuickStatsProps = {
  communityStats: CommunityStats;
};

export type { QuickStatsProps };
