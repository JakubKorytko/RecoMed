import type { APITypes } from '@api';

type ProfileHeaderProps = {
  currentUser: APITypes.User.UserProfile;
  onEditAvatar: () => void;
  alignLeft?: boolean;
};

export type { ProfileHeaderProps };
