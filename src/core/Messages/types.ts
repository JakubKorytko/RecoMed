import type { Dispatch, SetStateAction } from 'react';
import type { APIStatusValue, APITypes } from '@api';

type MessagesScreenData = {
  conversations: {
    items: APITypes.Messages.Conversation[];
    status: APIStatusValue;
    selectedId: string | null;
    onEndReached: () => void;
    onOpen: (conversationId: string) => void;
  };
  physicians: {
    items: APITypes.User.UserPhysicianListItem[];
    status: APIStatusValue;
    onStartConversation: (
      physician: APITypes.User.UserPhysicianListItem,
    ) => Promise<void>;
  };
  user: {
    current: APITypes.User.UserSession | null;
    status: APIStatusValue;
  };
  search: { query: string; onChange: Dispatch<SetStateAction<string>> };
  refresh: { refreshing: boolean; onRefresh: () => Promise<void> };
  onWideBack: () => void;
  onNewMessage: () => void;
};

type MessagesScreenViewModel = {
  isWide: boolean;
  headerTitle: string;
  headerSubtitle: string;
  layout: MessagesScreenData;
  fabVisible: boolean;
  onFabPress: () => void;
  newMessageModalVisible: boolean;
  modalPhysicians: APITypes.User.UserPhysicianListItem[];
  onCloseNewMessageModal: () => void;
  onSelectPhysicianFromModal: (
    physician: APITypes.User.UserPhysicianListItem,
  ) => void;
};

type ConversationListPatch = {
  conversationId: string;
  lastMessage?: APITypes.Messages.ConversationLastMessage & {
    attachments?: unknown[];
  };
  unreadCount?: number;
};

type ConversationListPatchContext = {
  activeConversationId: string | null;
  currentUserId?: number | null;
};

export type {
  MessagesScreenViewModel,
  MessagesScreenData,
  ConversationListPatch,
  ConversationListPatchContext,
};
