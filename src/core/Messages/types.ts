import type { Dispatch, SetStateAction } from 'react';
import type { APIStatusValue, APITypes } from '@api';

export type MessagesScreenData = {
  conversations: APITypes.Messages.Conversation[];
  conversationsStatus: APIStatusValue;
  physicians: APITypes.User.User[];
  physiciansStatus: APIStatusValue;
  currentUser: APITypes.User.User | null;
  currentUserStatus: APIStatusValue;
  refreshing: boolean;
  searchQuery: string;
  setSearchQuery: Dispatch<SetStateAction<string>>;
  selectedConversationId: string | null;
  showExtendedProfile: boolean;
  onRefresh: () => Promise<void>;
  openConversation: (conversationId: string) => void;
  handleNewConversation: (physician: APITypes.User.User) => Promise<void>;
  onWideBack: () => void;
};
