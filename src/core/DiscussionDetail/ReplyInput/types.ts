type ReplyInputProps = {
  value: string;
  replyingToName?: string | null;
  onChangeText: (text: string) => void;
  onClearReplyingTo?: () => void;
  onSend: () => void;
};

export type { ReplyInputProps };
