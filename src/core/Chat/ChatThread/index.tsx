import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import StickyKeyboardFooter from '@components/StickyKeyboardFooter';
import ReportModal from '@components/ReportModal';
import { callAPI, forgetDedupedCalls } from '@api';
import { useDataBank } from '@src/context/DataBankContext';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import ChatAttachmentPreview from '#app/Chat/ChatAttachmentPreview';
import ChatBlockingView from '#app/Chat/ChatBlockingView';
import FileDropZone from '@components/FileDropZone';
import { emitNotificationChange } from '#app/Notifications/events';
import ChatComposer from '#app/Chat/ChatComposer';
import ChatHeader from '#app/Chat/ChatHeader';
import ChatMessages from '#app/Chat/ChatMessages';
import { emitConversationListChange } from '#app/Chat/events';
import useChatActions from '#app/Chat/useChatActions';
import useChatSocket from '#app/Chat/useChatSocket';
import useChatDraft from '#app/Chat/chatDrafts';
import { registerOpenChat } from '#app/Chat/openChats';
import useChatThreadResources from '#app/Chat/ChatThread/useChatThreadResources';
import styles from '#app/Chat/ChatScreen/styles';
import useFitToKeyboard from '#app/Chat/useFitToKeyboard';
import type { ChatThreadProps } from '#app/Chat/ChatThread/types';
import type { ReportTarget } from '#app/Moderation/shared.types';
import type { SendMessageMethod } from '#app/Chat/ChatComposer/types';
import type { APITypes } from '@api';

function ChatThread({ conversationId, onBack, embedded }: ChatThreadProps) {
  const { currentUser } = useDataBank();
  const { colors } = useTheme();
  const { content } = useContent();
  const {
    conversation,
    setConversation,
    messages,
    setMessages,
    otherUser,
    blockingLoading,
    conversationStatus,
  } = useChatThreadResources(conversationId, currentUser?.id);

  // eslint-disable-next-line no-restricted-syntax -- Last-read marker must persist across renders without triggering re-renders
  const lastReadMarkerRef = useRef<string | null>(null);

  const [sending, setSending] = useState(false);
  const [reportTarget, setReportTarget] = useState<ReportTarget>(null);
  const {
    message: newMessage,
    setMessage: setNewMessage,
    attachments,
    setAttachments,
  } = useChatDraft(`${currentUser?.id}:${conversationId}`);

  const { attachFiles, handleAttachment, handleMoreOptions } = useChatActions({
    otherUser,
    conversationId: conversation?.id.toString(),
    isMuted: conversation?.isMuted,
    attachedCount: attachments.length,
    setAttachments,
    setMessages,
    setConversation,
  });
  const { isConnected: isChatSocketConnected } = useChatSocket({
    conversationId: conversation?.id.toString(),
    currentUserId: currentUser?.id,
    setMessages,
    enabled: Boolean(conversation?.id),
  });

  const lastIncomingId = messages.findLast((m) => !m.isOwn)?.id;

  useEffect(() => {
    lastReadMarkerRef.current = null;
  }, [conversationId]);

  useEffect(() => {
    if (!conversation?.id || conversationId.startsWith('new-')) {
      return;
    }
    const marker = `${conversation.id}:${lastIncomingId ?? ''}`;
    if (lastReadMarkerRef.current === marker) {
      return;
    }

    lastReadMarkerRef.current = marker;
    void (async () => {
      try {
        // Each incoming message needs its own request, not a reused earlier response.
        forgetDedupedCalls('messages$markAsRead');
        await callAPI('messages$markAsRead', {
          params: {
            conversationId: conversation.id.toString(),
          },
          body: undefined,
        });
        // The server also reads this chat's notifications, and a just-fetched count would be reused.
        forgetDedupedCalls('notifications$getUnreadCount');
        emitNotificationChange({ source: 'chat' });
        setConversation((prev) => (prev ? { ...prev, unreadCount: 0 } : prev));
        emitConversationListChange({
          conversationId: conversation.id.toString(),
          unreadCount: 0,
        });
      } catch (error) {
        lastReadMarkerRef.current = null;
        // The socket listener skipped this chat's refresh, so the count is fetched here.
        emitNotificationChange({ source: 'chat' });
        console.error('Error marking conversation as read:', error);
      }
    })();
  }, [conversation?.id, conversationId, lastIncomingId, setConversation]);

  const openChatId = isChatSocketConnected
    ? conversation?.id.toString()
    : undefined;

  useEffect(() => {
    if (!openChatId) return undefined;
    return registerOpenChat(openChatId);
  }, [openChatId]);

  const handleSend = (
    tempMessage: APITypes.Messages.Message,
    sendMessage: SendMessageMethod,
  ) => {
    const useOptimisticFallback = !isChatSocketConnected;

    setSending(true);
    setNewMessage('');
    setAttachments([]);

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

  useFitToKeyboard();

  if (!otherUser) {
    return (
      <ChatBlockingView
        loading={blockingLoading}
        handleBack={onBack}
        embedded={embedded}
      />
    );
  }

  return (
    <FileDropZone
      fill
      label={content('chat.dropToAttach')}
      onFiles={attachFiles}
    >
      <View
        style={[
          styles.container,
          {
            backgroundColor: embedded
              ? 'transparent'
              : colors.background.primary,
          },
        ]}
      >
        <ChatHeader
          otherUser={otherUser}
          onBack={onBack}
          showBack={!embedded}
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
          aboveTabBar={!embedded}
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
        <StickyKeyboardFooter
          aboveTabBar={!embedded}
          style={{
            backgroundColor: colors.background.secondary,
          }}
        >
          <ChatAttachmentPreview
            attachments={attachments}
            onRemove={(index) =>
              setAttachments((prev) => prev.filter((_, i) => i !== index))
            }
          />
          <ChatComposer
            attachments={attachments}
            message={newMessage}
            sending={sending}
            onAttach={handleAttachment}
            onChangeMessage={setNewMessage}
            onRestore={(text, files) => {
              setNewMessage(text);
              setAttachments(files);
            }}
            onSend={handleSend}
          />
        </StickyKeyboardFooter>
        <ReportModal
          visible={reportTarget !== null}
          onClose={() => setReportTarget(null)}
          reportTarget={reportTarget}
        />
      </View>
    </FileDropZone>
  );
}

export default ChatThread;
