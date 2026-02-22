import type { APITypes } from '@api';

type ProfileHeaderProps = {
  currentUser: APITypes.User.User;
  onEditAvatar: () => void;
};

export type { ProfileHeaderProps };
