import type { ChatFile } from '#app/Chat/types';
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
  attachment: ChatFile | null;
  message: string;
  sending: boolean;
  onAttach: () => void;
  onChangeMessage: (value: string) => void;
  onRestore: (message: string, attachment: ChatFile | null) => void;
  onSend: (
    tempMessage: APITypes.Messages.Message,
    sendMessage: SendMessageMethod,
  ) => void;
};

export type { ChatComposerProps, SendMessageMethod, SendMessageObject };
