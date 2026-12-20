import type { APITypes } from '@api';

type ChatHeaderProps = {
  otherUser: APITypes.User.UserCard;
  onBack: () => void;
  showBack?: boolean;
  onReportProfile: () => void;
  onMoreOptions: () => void;
};

export type { ChatHeaderProps };
