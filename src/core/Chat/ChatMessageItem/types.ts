import type { APITypes } from '@api';

type ChatMessageItemProps = {
  item: APITypes.Messages.Message;
  isOwn: boolean;
  showDate: boolean;
  otherUser: APITypes.User.User;
};

export type { ChatMessageItemProps };
