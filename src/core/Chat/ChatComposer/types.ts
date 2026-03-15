import type { APITypes } from '@api';

type ChatComposerProps = {
  attachment: APITypes.Messages.MessageAttachment | null;
  message: string;
  sending: boolean;
  bottomInset: number;
  onAttach: () => void;
  onChangeMessage: (value: string) => void;
  onSend: () => void;
};

export type { ChatComposerProps };
