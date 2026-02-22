import type { APITypes } from '@api';

type WelcomeBannerProps = {
  currentUser: APITypes.User.User;
  communityStats: APITypes.Stats.CommunityStats;
};

export type { WelcomeBannerProps };
