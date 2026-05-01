import type { APITypes } from '@api';

type ChatHeaderProps = {
  otherUser: APITypes.User.User;
  topInset: number;
  onBack: () => void;
  onCall: () => void;
  onReportProfile: () => void;
  onMoreOptions: () => void;
};

export type { ChatHeaderProps };
