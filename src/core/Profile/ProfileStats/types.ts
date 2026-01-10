type UserStats = {
  casesContributed: number;
  discussionsStarted: number;
  totalLikes: number;
  reputation: number;
};

type ProfileStatsProps = {
  stats: UserStats;
};

export type { ProfileStatsProps };
