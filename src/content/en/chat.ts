import { merge } from '@src/content/helpers';

const chat = {
  title: 'Chat',
  conversationNotFound: 'Conversation not found',
  online: 'Online',
  offline: 'Offline',
  startConversation: 'Start the conversation by sending a message',
  addMessage: 'Add a message...',
  noMessagesYet: 'No messages yet',
  attachmentPreview: 'Attachment',
  typeMessage: 'Type a message...',
  sendAttachment: {
    title: 'Send Attachment',
    message: 'Choose what to share',
    photo: 'Photo',
    document: 'Document',
    caseReference: 'Case Reference',
  },
  options: {
    title: 'Chat Options',
    message: 'What would you like to do?',
    viewProfile: 'View Profile',
    muteNotifications: 'Mute Notifications',
    unmuteNotifications: 'Unmute Notifications',
    clearChat: 'Clear Chat',
  },
  notificationsMuted: {
    title: 'Notifications Muted',
    message: 'You will no longer receive notifications from this conversation.',
  },
  notificationsUnmuted: {
    title: 'Notifications On',
    message: 'You will receive notifications from this conversation again.',
  },
  clearChat: {
    title: 'Clear Chat?',
    message: merge(
      'This will delete all messages in this conversation.',
      'This action cannot be undone.',
    ),
    clear: 'Clear',
  },
  attachmentRejectedTitle: 'Cannot attach this file',
  attachmentTooLarge: 'Files can be up to 10 MB.',
  attachmentWrongType:
    'Only JPEG, PNG, GIF, WebP images and PDF files can be sent.',
  serverUnreachable:
    'Could not connect to the server. Check your connection and try again.',
  sendRefused:
    'The message was not sent. The other person may have messages turned off, one of you may have blocked the other, or a file was rejected by the security check.',
  sendUnreachable:
    'Could not connect to the server, so the message was not sent. Check your connection and try again.',
  tooManyAttachments: 'You can attach up to 3 files to one message.',
  dropToAttach: 'Drop a file to attach it',
  attachChoice: {
    title: 'Attach a file',
    message: 'Choose where to pick the file from.',
    photos: 'Photo library',
    files: 'Files (PDF or image)',
  },
  a11y: {
    attach: 'Attach a file',
    send: 'Send message',
    report: 'Report user',
    moreOptions: 'More options',
  },
  actionFailedTitle: 'Action Failed',
  actionFailedMessage: 'We could not complete this action. Please try again.',
  muteNotAvailable: 'Mute notifications are not yet available.',
  clearChatNotAvailable: 'Clear chat is not yet available.',
  messages: {
    title: 'Messages',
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
    selectConversation: 'Select a conversation',
    selectConversationDescription:
      'Pick a conversation from the list or start a new one',
    noMatchesFor: (query: string) => `Nothing matches "${query}"`,
    tryAdjustingSearch: 'Try adjusting your search terms',
    clearSearch: 'Clear search',
    noUnread: 'No unread conversations',
    noArchived: 'No archived conversations',
    noUnreadDescription: 'You are all caught up',
    noArchivedDescription: 'Archived conversations will appear here',
    showAll: 'Show all conversations',
  },
} as const;

export default chat;
