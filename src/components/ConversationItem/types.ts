import type { Conversation } from "@src/types/message";

interface ConversationItemProps {
  conversation: Conversation;
  onPress: () => void;
}

export type { ConversationItemProps };
