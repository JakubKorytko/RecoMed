const openChats = new Map<string, number>();

/** A chat listed here marks its own incoming messages as read. */
const registerOpenChat = (conversationId: string) => {
  openChats.set(conversationId, (openChats.get(conversationId) ?? 0) + 1);

  return () => {
    const left = (openChats.get(conversationId) ?? 1) - 1;
    if (left > 0) {
      openChats.set(conversationId, left);
      return;
    }
    openChats.delete(conversationId);
  };
};

const isChatOpen = (conversationId: string) => openChats.has(conversationId);

export { registerOpenChat, isChatOpen };
