import type { APITypes, APIStatusValue } from '@api';

type ChatMessagesProps = {
  status: APIStatusValue;
  messages: APITypes.Messages.Message[];
  otherUser: APITypes.User.User;
  currentUserId?: number;
  onReportMessage: (messageId: number, senderId: number) => void;
};

export type { ChatMessagesProps };
