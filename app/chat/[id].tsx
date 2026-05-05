import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ReportModal from '@components/ReportModal';
import ChatAttachmentPreview from '#app/Chat/ChatAttachmentPreview';
import ChatComposer from '#app/Chat/ChatComposer';
import ChatHeader from '#app/Chat/ChatHeader';
import ChatMessages from '#app/Chat/ChatMessages';
import useChatActions from '#app/Chat/useChatActions';
import useChatSocket from '#app/Chat/useChatSocket';
import { useDataBank } from '@src/context/DataBankContext';
import { useTheme } from '@src/context/ThemeContext';
import { APIStatus, callAPI } from '@api';
import styles from '#app/Chat/ChatScreen/styles';
import { getOtherParticipant } from '#app/Chat/helpers';
import ChatBlockingView from '#app/Chat/ChatBlockingView';
import type { SendMessageMethod } from '#app/Chat/ChatComposer/types';
import type { APITypes } from '@api';

type URLParams = {
  id: string;
};

function ChatScreen() {
  const { id } = useLocalSearchParams<URLParams>();
  const router = useRouter();
  const { currentUser } = useDataBank();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const handleBack = () => {
    const canGoBack =
      typeof (router as { canGoBack?: () => boolean }).canGoBack === 'function'
        ? (router as { canGoBack: () => boolean }).canGoBack()
        : false;
    if (!canGoBack) {
      router.replace('/(tabs)/messages' as never);
      return;
    }
    router.back();
  };

  const [conversation, setConversation] =
    useState<APITypes.Messages.Conversation | null>(null);
  const [messages, setMessages] = useState<APITypes.Messages.Message[]>([]);
  const [otherUser, setOtherUser] = useState<APITypes.User.User | null>(null);
  const [loading, setLoading] = useState(true);
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [attachment, setAttachment] =
    useState<APITypes.Messages.MessageAttachment | null>(null);
  const [reportTarget, setReportTarget] = useState<{
    targetType: APITypes.Reports.ReportTargetType;
    targetId: number;
    targetAuthorId?: number;
  } | null>(null);
  const lastReadConversationIdRef = useRef<number | null>(null);

  const { handleAttachment, handleCall, handleMoreOptions } = useChatActions({
    otherUser,
    conversationId: conversation?.id.toString(),
    setAttachment,
    setMessages,
    setConversation,
  });
  const { isConnected: isChatSocketConnected } = useChatSocket({
    caseId: conversation?.id.toString(),
    setMessages,
    enabled: Boolean(conversation?.id),
  });

  useEffect(() => {
    let isActive = true;
    setLoading(true);
    setConversation(null);
    setMessages([]);
    setOtherUser(null);
    const loadData = async () => {
      try {
        if (id.startsWith('new-')) {
          const userId = id.replace('new-', '');
          const { value: user } = await callAPI('user$getUserById', {
            userId,
          });
          if (!isActive) return;
          setOtherUser(user);
          setMessages([]);
        } else if (id) {
          const { value: conv } = await callAPI(
            'messages$getConversationById',
            {
              conversationId: id,
            },
          );
          if (!isActive) return;
          if (conv) {
            setConversation(conv);
            setOtherUser(
              getOtherParticipant(conv.participants, currentUser?.id),
            );
            const { value: msgs } = await callAPI('messages$getMessages', {
              conversationId: id,
            });
            setMessages(msgs ?? []);
          }
        } else {
          return;
        }
      } catch (error) {
        console.error('Error loading chat:', error);
      } finally {
        if (isActive) setLoading(false);
      }
    };
    void loadData();
    return () => {
      isActive = false;
    };
  }, [id]);

  useEffect(() => {
    if (!conversation) {
      return;
    }
    setOtherUser(
      getOtherParticipant(conversation.participants, currentUser?.id),
    );
  }, [conversation, currentUser?.id]);

  useEffect(() => {
    if (!conversation?.id || id.startsWith('new-')) {
      return;
    }
    if (lastReadConversationIdRef.current === conversation.id) {
      return;
    }

    lastReadConversationIdRef.current = conversation.id;
    void (async () => {
      try {
        await callAPI('messages$markAsRead', {
          params: {
            conversationId: conversation.id.toString(),
          },
          body: undefined,
        });
        setConversation((prev) => (prev ? { ...prev, unreadCount: 0 } : prev));
      } catch (error) {
        lastReadConversationIdRef.current = null;
        console.error('Error marking conversation as read:', error);
      }
    })();
  }, [conversation?.id, id]);

  const handleSend = (
    tempMessage: APITypes.Messages.Message,
    sendMessage: SendMessageMethod,
  ) => {
    const useOptimisticFallback = !isChatSocketConnected;

    setSending(true);
    setNewMessage('');
    setAttachment(null);

    if (useOptimisticFallback) {
      setMessages((prev) => [...prev, tempMessage]);
    }

    sendMessage({
      useOptimisticFallback,
      tempMessage,
      currentMessages: messages,
      otherUserID: otherUser?.id,
      conversation: conversation,
      onNewConversation: setConversation,
    })
      .then(setMessages)
      .catch((error) => {
        console.error('Error sending a message:', error);
        if (useOptimisticFallback) {
          setMessages((prev) => prev.filter((m) => m.id !== tempMessage.id));
        }
      })
      .finally(() => {
        setSending(false);
      });
  };

  const conversationStatus = loading ? APIStatus.loading : APIStatus.success;

  if (!otherUser) {
    return <ChatBlockingView loading={loading} handleBack={handleBack} />;
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={0}
    >
      <ChatHeader
        otherUser={otherUser}
        topInset={insets.top}
        onBack={handleBack}
        onCall={handleCall}
        onReportProfile={() =>
          setReportTarget({
            targetType: 'profile',
            targetId: otherUser.id,
            targetAuthorId: otherUser.id,
          })
        }
        onMoreOptions={handleMoreOptions}
      />
      <ChatMessages
        status={conversationStatus}
        messages={messages}
        otherUser={otherUser}
        onReportMessage={(messageId, senderId) =>
          setReportTarget({
            targetType: 'message',
            targetId: messageId,
            targetAuthorId: senderId,
          })
        }
      />
      {attachment && (
        <ChatAttachmentPreview
          attachment={attachment}
          onRemove={() => setAttachment(null)}
        />
      )}
      <ChatComposer
        attachment={attachment}
        message={newMessage}
        sending={sending}
        bottomInset={insets.bottom}
        onAttach={handleAttachment}
        onChangeMessage={setNewMessage}
        onSend={handleSend}
      />
      <ReportModal
        visible={reportTarget !== null}
        onClose={() => setReportTarget(null)}
        reportTarget={reportTarget}
      />
    </KeyboardAvoidingView>
  );
}

export default ChatScreen;
