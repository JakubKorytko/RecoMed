import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ApiStatusView from '@components/ApiStatusView';
import Header from '@components/Header';
import ReportModal from '@components/ReportModal';
import ChatAttachmentPreview from '#app/Chat/ChatAttachmentPreview';
import ChatComposer from '#app/Chat/ChatComposer';
import ChatHeader from '#app/Chat/ChatHeader';
import ChatMessages from '#app/Chat/ChatMessages';
import useChatActions from '#app/Chat/useChatActions';
import useChatSocket from '#app/Chat/useChatSocket';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import { APIStatus, callAPI } from '@api';
import styles from '#app/Chat/ChatScreen/styles';
import type { APITypes } from '@api';

type URLParams = {
  id: string;
};

const upsertMessage = (
  current: APITypes.Messages.Message[],
  incoming: APITypes.Messages.Message,
) => {
  const existingIndex = current.findIndex(
    (message) => message.id === incoming.id,
  );

  if (existingIndex === -1) {
    return [...current, incoming].sort(
      (left, right) =>
        new Date(left.createdAt).getTime() -
        new Date(right.createdAt).getTime(),
    );
  }

  const next = [...current];
  next[existingIndex] = {
    ...next[existingIndex],
    ...incoming,
    isOwn: Boolean(next[existingIndex]?.isOwn || incoming.isOwn),
  };
  return next.sort(
    (left, right) =>
      new Date(left.createdAt).getTime() - new Date(right.createdAt).getTime(),
  );
};

const getOtherParticipant = (
  participants: APITypes.User.User[],
  currentUserId?: number | null,
) =>
  participants.find((participant) => participant.id !== currentUserId) ??
  participants[0] ??
  null;

function ChatScreen() {
  const { id } = useLocalSearchParams<URLParams>();
  const router = useRouter();
  const { currentUser } = useDataBank();
  const { showModal } = useModal();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { content } = useContent();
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
    conversationId: conversation?.id?.toString(),
    setAttachment,
    setMessages,
    setConversation,
  });
  const { isConnected: isChatSocketConnected } = useChatSocket({
    caseId: conversation?.id?.toString(),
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
        if (id?.startsWith('new-')) {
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
            if (!isActive) return;
            setMessages(msgs ?? []);
          }
        } else {
          return;
        }
      } catch (error) {
        console.error('Error loading chat:', error);
      } finally {
        if (!isActive) return;
        setLoading(false);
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
    if (!conversation?.id || id?.startsWith('new-')) {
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

  const handleSend = async () => {
    if ((!newMessage.trim() && !attachment) || sending || !currentUser) return;

    setSending(true);
    const messageContent = attachment
      ? `${newMessage.trim()}${newMessage.trim() ? '\n' : ''}[Attachment: ${attachment.name}]`
      : newMessage.trim();
    setNewMessage('');
    setAttachment(null);

    const useOptimisticFallback = !isChatSocketConnected;
    const tempId = -Date.now();
    const tempMessage: APITypes.Messages.Message = {
      id: tempId,
      senderId: currentUser.id ?? 0,
      content: messageContent,
      status: 'sent',
      createdAt: new Date().toISOString(),
    };
    if (useOptimisticFallback) {
      setMessages((prev) => [...prev, tempMessage]);
    }

    try {
      let targetConversation = conversation;
      if (!targetConversation && otherUser?.id) {
        const startResult = await callAPI('messages$startConversation', {
          params: undefined,
          body: { userId: otherUser.id.toString() },
        });
        if (startResult.status === APIStatus.success && startResult.value) {
          targetConversation = startResult.value;
          setConversation(startResult.value);
          router.replace(`/chat/${startResult.value.id}` as never);
        }
      }
      if (!targetConversation) {
        setMessages((prev) => prev.filter((m) => m.id !== tempId));
        return;
      }

      const { value: sentMessage } = await callAPI('messages$sendMessage', {
        params: {
          conversationId: targetConversation.id.toString(),
        },
        body: {
          content: messageContent,
        },
      });
      if (sentMessage) {
        setMessages((prev) =>
          useOptimisticFallback
            ? prev.map((m) => (m.id === tempId ? sentMessage : m))
            : upsertMessage(prev, sentMessage),
        );
      } else if (useOptimisticFallback) {
        setMessages((prev) => prev.filter((m) => m.id !== tempId));
      }
    } catch (error) {
      console.error('Error sending message:', error);
      if (useOptimisticFallback) {
        setMessages((prev) => prev.filter((m) => m.id !== tempId));
      }
    } finally {
      setSending(false);
    }
  };

  const handleSubmitReport = async (reason: string, details: string) => {
    if (!reportTarget) return;
    const createResult = await callAPI('reports$createReport', {
      body: {
        targetType: reportTarget.targetType,
        targetId: reportTarget.targetId,
        reason,
        details,
      },
    });
    if (createResult.status === APIStatus.success) {
      showModal({
        title: content('common.reportSubmitted'),
        message: content('common.reportSubmittedMessage'),
        icon: 'checkmark-circle-outline',
        iconColor: colors.success,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    showModal({
      title: content('common.reportFailedTitle'),
      message: content('common.reportFailedMessage'),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const conversationStatus = loading ? APIStatus.loading : APIStatus.success;

  if (!otherUser && !loading) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background.primary },
        ]}
      >
        <Header title={content('chat.title')} showBack onBack={handleBack} />
        <View style={styles.errorContainer}>
          <Ionicons
            name="alert-circle-outline"
            size={64}
            color={colors.neutral[500]}
          />
          <Text style={[styles.errorText, { color: colors.text.secondary }]}>
            {content('chat.conversationNotFound')}
          </Text>
        </View>
      </View>
    );
  }

  if (!otherUser) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background.primary },
        ]}
      >
        <Header title={content('chat.title')} showBack onBack={handleBack} />
        <ApiStatusView
          status={APIStatus.loading}
          placeholderItemStyle={{ minHeight: 220, borderRadius: 18 }}
          placeholderContainerStyle={{ paddingHorizontal: Sizes.spacing.lg }}
        />
      </View>
    );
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
        onSend={() => {
          void handleSend();
        }}
      />
      <ReportModal
        visible={reportTarget !== null}
        onClose={() => setReportTarget(null)}
        onSubmit={handleSubmitReport}
      />
    </KeyboardAvoidingView>
  );
}

export default ChatScreen;
