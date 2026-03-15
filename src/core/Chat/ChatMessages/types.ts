import type { APITypes, APIStatusValue } from '@api';

type ChatMessagesProps = {
  status: APIStatusValue;
  loadingMessage: string;
  messages: APITypes.Messages.Message[];
  otherUser: APITypes.User.User;
  currentUserId?: number;
};

export type { ChatMessagesProps };
