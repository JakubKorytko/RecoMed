import type { APITypes } from '@api';

interface ConversationItemProps {
  conversation: APITypes.Messages.Conversation;
  onPress: () => void;
  isActive?: boolean;
}

export type { ConversationItemProps };
