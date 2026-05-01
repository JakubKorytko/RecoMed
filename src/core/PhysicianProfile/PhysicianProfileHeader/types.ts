import type { APITypes } from '@api';

type PhysicianProfileHeaderProps = {
  physician: APITypes.User.User;
  specColor: string;
  isOwnProfile: boolean;
  isFollowing: boolean;
  canBanUser?: boolean;
  isUserBanned?: boolean;
  onMessage: () => void;
  onBanUser?: () => void;
  onFollow: () => void;
};

export type { PhysicianProfileHeaderProps };
