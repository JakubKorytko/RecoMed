import type { User } from '@src/types/user';

type CommunityStats = {
  activeToday: number;
};

type WelcomeBannerProps = {
  currentUser: User;
  communityStats: CommunityStats;
};

export type { WelcomeBannerProps };
