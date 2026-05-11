import type { APITypes } from '@api';

type ProfileHeaderProps = {
  currentUser: APITypes.User.User;
  onEditAvatar: () => void;
  alignLeft?: boolean;
};

export type { ProfileHeaderProps };
