import type { APITypes } from '@api';

type PhysicianProfileHeaderProps = {
  physician: APITypes.User.User;
  specColor: string;
  isOwnProfile: boolean;
  isFollowing: boolean;
  onMessage: () => void;
  onFollow: () => void;
};

export type { PhysicianProfileHeaderProps };
