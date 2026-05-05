import type { APITypes } from '@api';

type SendMessageObject = {
  currentMessages: APITypes.Messages.Message[];
  useOptimisticFallback: boolean;
  tempMessage: APITypes.Messages.Message;
  conversation: APITypes.Messages.Conversation | null;
  otherUserID: number | undefined;
  onNewConversation: (conversation: APITypes.Messages.Conversation) => void;
};

type SendMessageMethod = (
  data: SendMessageObject,
) => Promise<APITypes.Messages.Message[]>;

type ChatComposerProps = {
  attachment: APITypes.Messages.MessageAttachment | null;
  message: string;
  sending: boolean;
  bottomInset: number;
  onAttach: () => void;
  onChangeMessage: (value: string) => void;
  onSend: (
    tempMessage: APITypes.Messages.Message,
    sendMessage: SendMessageMethod,
  ) => void;
};

export type { ChatComposerProps, SendMessageMethod, SendMessageObject };
