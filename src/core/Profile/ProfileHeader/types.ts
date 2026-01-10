import type { User } from '@src/types/user';

type ProfileHeaderProps = {
  currentUser: User;
  onEditAvatar: () => void;
};

export type { ProfileHeaderProps };
