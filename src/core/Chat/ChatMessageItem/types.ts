import type { APITypes } from '@api';

type ChatMessageItemProps = {
  item: APITypes.Messages.Message;
  isOwn: boolean;
  showDate: boolean;
  showAvatar?: boolean;
  otherUser: APITypes.User.UserCard;
  onReport?: (messageId: number, senderId: number) => void;
  /** Inverted FlatList cells use `column-reverse`; put bubble first in DOM so the date chip stays above the bubble. */
  invertCellVerticalOrder?: boolean;
  animateIn?: boolean;
};

type MessageStatusIconName = 'checkmark-done' | 'checkmark';

export type { ChatMessageItemProps, MessageStatusIconName };
