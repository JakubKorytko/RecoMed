// eslint-disable-next-line no-restricted-imports -- This ref stores the last-read conversation id across renders.
import React, { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ReportModal from '@components/ReportModal';
import { APIStatus, callAPI } from '@api';
import { useDataBank } from '@src/context/DataBankContext';
import { useTheme } from '@src/context/ThemeContext';
import ChatAttachmentPreview from '#app/Chat/ChatAttachmentPreview';
import ChatBlockingView from '#app/Chat/ChatBlockingView';
import ChatComposer from '#app/Chat/ChatComposer';
import ChatHeader from '#app/Chat/ChatHeader';
import ChatMessages from '#app/Chat/ChatMessages';
import useChatActions from '#app/Chat/useChatActions';
import useChatSocket from '#app/Chat/useChatSocket';
import { getOtherParticipant } from '#app/Chat/helpers';
import styles from '#app/Chat/ChatScreen/styles';
import type { ChatThreadProps } from '#app/Chat/ChatThread/types';
import type { ReportTarget } from '#app/Moderation/shared.types';
import type { SendMessageMethod } from '#app/Chat/ChatComposer/types';
import type { APITypes } from '@api';

function ChatThread({ conversationId, onBack, embedded }: ChatThreadProps) {
  const { currentUser } = useDataBank();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  const [conversation, setConversation] =
    useState<APITypes.Messages.Conversation | null>(null);
  const [messages, setMessages] = useState<APITypes.Messages.Message[]>([]);
  const [otherUser, setOtherUser] = useState<APITypes.User.User | null>(null);
  const [loading, setLoading] = useState(true);
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [attachment, setAttachment] =
    useState<APITypes.Messages.MessageAttachment | null>(null);
  const [reportTarget, setReportTarget] = useState<ReportTarget>(null);
  const lastReadConversationIdRef = useRef<number | null>(null);

  const { handleAttachment, handleCall, handleMoreOptions } = useChatActions({
    otherUser,
    conversationId: conversation?.id.toString(),
    setAttachment,
    setMessages,
    setConversation,
  });
  const { isConnected: isChatSocketConnected } = useChatSocket({
    conversationId: conversation?.id.toString(),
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
      if (conversationId.startsWith('new-')) {
        const userId = conversationId.replace('new-', '');
        const { value: user } = await callAPI('user$getUserById', {
          userId,
        });
        if (!isActive) return;
        setOtherUser(user);
        setMessages([]);
      } else {
        const { value: conv } = await callAPI('messages$getConversationById', {
          conversationId,
        });
        if (!isActive) return;
        if (conv) {
          setConversation(conv);
          setOtherUser(getOtherParticipant(conv.participants, currentUser?.id));
          const { value: msgs } = await callAPI('messages$getMessages', {
            conversationId,
          });
          setMessages(msgs ?? []);
        }
      }

      setLoading(false);
    };

    const handleLoadError = (error: unknown) => {
      console.error('Error loading chat:', error);
      if (isActive) {
        setLoading(false);
      }
    };

    void loadData().catch(handleLoadError);

    return () => {
      isActive = false;
    };
  }, [conversationId, currentUser?.id]);

  useEffect(() => {
    if (!conversation) {
      return;
    }
    setOtherUser(
      getOtherParticipant(conversation.participants, currentUser?.id),
    );
  }, [conversation, currentUser?.id]);

  useEffect(() => {
    if (!conversation?.id || conversationId.startsWith('new-')) {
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
  }, [conversation?.id, conversationId]);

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

    const finishSending = () => {
      setSending(false);
    };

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
      .then(finishSending, finishSending);
  };

  const conversationStatus = loading ? APIStatus.loading : APIStatus.success;

  if (!otherUser) {
    return <ChatBlockingView loading={loading} handleBack={onBack} />;
  }

  return (
    <KeyboardAvoidingView
      style={[
        styles.container,
        {
          backgroundColor: embedded ? 'transparent' : colors.background.primary,
        },
      ]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={0}
    >
      <ChatHeader
        otherUser={otherUser}
        topInset={insets.top}
        onBack={onBack}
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

export default ChatThread;
