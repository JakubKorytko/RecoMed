import type { Dispatch, SetStateAction } from 'react';
import type { APIStatusValue, APITypes } from '@api';

type MessagesScreenData = {
  conversations: APITypes.Messages.Conversation[];
  conversationsStatus: APIStatusValue;
  physicians: APITypes.User.UserPhysicianListItem[];
  physiciansStatus: APIStatusValue;
  currentUser: APITypes.User.UserSession | null;
  currentUserStatus: APIStatusValue;
  refreshing: boolean;
  searchQuery: string;
  setSearchQuery: Dispatch<SetStateAction<string>>;
  selectedConversationId: string | null;
  showExtendedProfile: boolean;
  onRefresh: () => Promise<void>;
  openConversation: (conversationId: string) => void;
  handleNewConversation: (
    physician: APITypes.User.UserPhysicianListItem,
  ) => Promise<void>;
  onWideBack: () => void;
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
  lastMessage?: APITypes.Messages.ConversationLastMessage;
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
