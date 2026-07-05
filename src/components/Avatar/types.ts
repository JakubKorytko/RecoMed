import type { avatarSizes } from './styles';

interface AvatarProps {
  uri?: string | null;
  name: string;
  size?: keyof typeof avatarSizes;
  isOnline?: boolean;
  showStatus?: boolean;
}

export type { AvatarProps };
