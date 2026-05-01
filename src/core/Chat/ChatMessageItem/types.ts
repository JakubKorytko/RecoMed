import type { APITypes } from '@api';

type ChatMessageItemProps = {
  item: APITypes.Messages.Message;
  isOwn: boolean;
  showDate: boolean;
  otherUser: APITypes.User.User;
  onReport?: (messageId: number, senderId: number) => void;
};

export type { ChatMessageItemProps };
