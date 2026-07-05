import type { APITypes } from '@api';

type PhysicianProfileHeaderProps = {
  physician: APITypes.User.UserProfile;
  specColor: string;
  isOwnProfile: boolean;
  isFollowing: boolean;
  canBanUser?: boolean;
  isUserBanned?: boolean;
  canBlockUser?: boolean;
  isBlocked?: boolean;
  onMessage: () => void;
  onReport: () => void;
  onBanUser?: () => void;
  onBlockToggle?: () => void;
  onFollow: () => void;
};

export type { PhysicianProfileHeaderProps };
