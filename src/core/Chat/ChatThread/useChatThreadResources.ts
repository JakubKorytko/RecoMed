import { useEffect, useRef, useState } from 'react';
import { APIStatus, DataPreserve, useAPI } from '@api';
import { getOtherParticipant, normalizeMessage } from '#app/Chat/helpers';
import type { APIStatusValue, APITypes } from '@api';
import type { ChatThreadResources } from '#app/Chat/ChatThread/types';

function useChatThreadResources(
  conversationId: string,
  currentUserId: number | null | undefined,
): ChatThreadResources {
  const isNewChat = conversationId.startsWith('new-');
  const existingConversationId = isNewChat ? undefined : conversationId;
  const newChatUserId = isNewChat
    ? conversationId.replace('new-', '')
    : undefined;

  const { value: newChatUser, status: newChatUserStatus } = useAPI(
    'user$getUserById',
    {
      weak: true,
      userId: newChatUserId,
    },
  );

  const { value: conversationFromApi, status: conversationFromApiStatus } =
    useAPI('messages$getConversationById', {
      weak: true,
      conversationId: existingConversationId,
    });

  const {
    value: messagesFromApi,
    status: messagesFromApiStatus,
    revalidate: revalidateMessages,
  } = useAPI('messages$getMessages', {
    weak: true,
    placeholder: [],
    conversationId: existingConversationId,
  });

  const [conversation, setConversation] =
    useState<APITypes.Messages.Conversation | null>(null);
  const [messages, setMessages] = useState<APITypes.Messages.Message[]>([]);
  // eslint-disable-next-line no-restricted-syntax -- Route identity across remounts without reading refs during render
  const prevRouteConversationIdRef = useRef(conversationId);

  useEffect(() => {
    if (prevRouteConversationIdRef.current !== conversationId) {
      prevRouteConversationIdRef.current = conversationId;
      setConversation(null);
      setMessages([]);
    }
  }, [conversationId]);

  useEffect(() => {
    if (isNewChat) {
      setConversation(null);
      return;
    }
    if (conversationFromApiStatus === APIStatus.success) {
      setConversation(conversationFromApi);
    }
    if (
      conversationFromApiStatus === APIStatus.failed ||
      conversationFromApiStatus === APIStatus.fatal
    ) {
      setConversation(null);
    }
  }, [isNewChat, conversationFromApi, conversationFromApiStatus]);

  useEffect(() => {
    if (isNewChat) {
      return;
    }
    if (messagesFromApiStatus === APIStatus.success) {
      setMessages(
        messagesFromApi.map((message) =>
          normalizeMessage(message, currentUserId),
        ),
      );
    }
  }, [isNewChat, messagesFromApi, messagesFromApiStatus, currentUserId]);

  useEffect(() => {
    if (isNewChat || !existingConversationId) {
      return;
    }
    if (!DataPreserve.shouldSuppressMountRefetch()) {
      return;
    }
    void revalidateMessages();
  }, [isNewChat, existingConversationId, revalidateMessages]);

  const effectiveConversation = conversation ?? conversationFromApi ?? null;

  let otherUser: APITypes.User.UserCard | null = null;
  if (isNewChat) {
    otherUser = newChatUser ?? null;
  } else if (effectiveConversation) {
    otherUser = getOtherParticipant(
      effectiveConversation.participants,
      currentUserId,
    );
  }

  const chatNotFound =
    !isNewChat &&
    conversationFromApiStatus === APIStatus.success &&
    !conversationFromApi;

  const blockingLoading =
    !chatNotFound &&
    (isNewChat
      ? newChatUserStatus === APIStatus.loading ||
        newChatUserStatus === APIStatus.idle
      : conversationFromApiStatus === APIStatus.loading ||
        conversationFromApiStatus === APIStatus.idle ||
        messagesFromApiStatus === APIStatus.loading ||
        messagesFromApiStatus === APIStatus.idle);

  let conversationStatus: APIStatusValue;
  if (isNewChat) {
    conversationStatus = APIStatus.success;
  } else if (
    messagesFromApiStatus === APIStatus.loading ||
    messagesFromApiStatus === APIStatus.idle
  ) {
    conversationStatus = APIStatus.loading;
  } else {
    conversationStatus = APIStatus.success;
  }

  return {
    conversation,
    setConversation,
    messages,
    setMessages,
    otherUser,
    blockingLoading,
    conversationStatus,
  };
}

export default useChatThreadResources;
