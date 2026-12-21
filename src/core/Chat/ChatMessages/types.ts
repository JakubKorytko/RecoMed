import type { APITypes, APIStatusValue } from '@api';

type ChatMessagesProps = {
  status: APIStatusValue;
  messages: APITypes.Messages.Message[];
  otherUser: APITypes.User.UserCard;
  onReportMessage: (messageId: number, senderId: number) => void;
  aboveTabBar: boolean;
};

type ChatListModel = {
  fingerprint: string;
  inverted: APITypes.Messages.Message[];
  olderNeighbor: Map<number, APITypes.Messages.Message | undefined>;
};

export type { ChatMessagesProps, ChatListModel };
