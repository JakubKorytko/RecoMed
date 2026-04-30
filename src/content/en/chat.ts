import { merge } from '@src/content/helpers';

const chat = {
  title: 'Chat',
  loadingConversation: 'Loading conversation...',
  conversationNotFound: 'Conversation not found',
  online: 'Online',
  offline: 'Offline',
  startConversation: 'Start the conversation by sending a message',
  addMessage: 'Add a message...',
  typeMessage: 'Type a message...',
  sendAttachment: {
    title: 'Send Attachment',
    message: 'Choose what to share',
    photo: 'Photo',
    document: 'Document',
    caseReference: 'Case Reference',
  },
  call: {
    title: 'Start Call',
    message: (name: string) =>
      `Would you like to call ${name || 'this physician'}?`,
    voiceCall: 'Voice Call',
    videoCall: 'Video Call',
    calling: 'Calling...',
    connecting: (name: string) => `Connecting to ${name}...`,
    startingVideoCall: (name: string) => `Starting video call with ${name}...`,
    endCall: 'End Call',
  },
  options: {
    title: 'Chat Options',
    message: 'What would you like to do?',
    viewProfile: 'View Profile',
    muteNotifications: 'Mute Notifications',
    clearChat: 'Clear Chat',
  },
  notificationsMuted: {
    title: 'Notifications Muted',
    message: 'You will no longer receive notifications from this conversation.',
  },
  clearChat: {
    title: 'Clear Chat?',
    message: merge(
      'This will delete all messages in this conversation.',
      'This action cannot be undone.',
    ),
    clear: 'Clear',
  },
  attachmentsNotAvailable: 'Attachment uploads are not yet available.',
  callsNotAvailable: 'Calling is not yet available in this build.',
  actionFailedTitle: 'Action Failed',
  actionFailedMessage: 'We could not complete this action. Please try again.',
  muteNotAvailable: 'Mute notifications is not yet available.',
  clearChatNotAvailable: 'Clear chat is not yet available.',
  messages: {
    title: 'Messages',
    loadingMessages: 'Loading messages...',
    unreadCount: (count: number) => `${count} unread`,
    allCaughtUp: 'All caught up',
    searchConversations: 'Search conversations...',
    onlineNow: 'Online Now',
    newMessage: 'New Message',
    searchPhysicians: 'Search physicians...',
    noPhysiciansFound: 'No physicians found',
    conversations: 'Conversations',
    filterConversations: 'Filter Conversations',
    showWhichConversations: 'Show which conversations?',
    all: 'All',
    unread: 'Unread',
    archived: 'Archived',
    noConversationsYet: 'No conversations yet',
    noConversationsDescription:
      'Start a conversation with a colleague to collaborate on cases',
    findColleagues: 'Find Colleagues',
  },
} as const;

export default chat;
