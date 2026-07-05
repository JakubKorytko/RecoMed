import type { APITypes } from '@api';

type WelcomeBannerProps = {
  currentUser: APITypes.User.UserSession;
  communityStats: APITypes.Stats.CommunityStats;
};

export type { WelcomeBannerProps };
