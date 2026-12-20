const getConversationRoute = (
  conversationId: number | string,
  isWide: boolean,
) => {
  if (isWide) {
    return {
      pathname: '/(tabs)/messages' as const,
      params: { chatId: String(conversationId) },
    };
  }

  return `/messages/${conversationId}` as const;
};

export default getConversationRoute;
