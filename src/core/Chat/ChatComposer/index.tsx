import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { TextInput, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useAppRouter } from '@navigation';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import getConversationRoute from '#app/Messages/getConversationRoute';
import useComposerBottomPadding from '@src/utils/useComposerBottomPadding';
import { APIStatus, callAPI, APISessionCache } from '@api';
import { emitConversationListChange } from '#app/Chat/events';
import { upsertMessage } from '#app/Chat/helpers';
import { useDataBank } from '@src/context/DataBankContext';
import Interactive from '@components/Interactive';
import submitOnEnter from '@src/utils/submitOnEnter';
import withAlpha from '@src/theme/withAlpha';
import { FOCUS_TRANSITION } from '@src/theme/animations';
import CharCount from '@components/CharCount';
import INPUT_LIMITS from '@src/constants/inputLimits';
import styles from './styles';
import buildAttachmentBody from './buildAttachmentBody';
import useSendErrorModal from './useSendErrorModal';
import useStaleCorrectionGuard from './useStaleCorrectionGuard';
import type { ChatComposerProps, SendMessageObject } from './types';
import type { APITypes } from '@api';

function ChatComposer({
  attachments,
  message,
  sending,
  onAttach,
  onChangeMessage,
  onSend,
  onRestore,
}: ChatComposerProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const composerBottomPadding = useComposerBottomPadding();
  const hasAttachments = attachments.length > 0;
  const isSendDisabled = (!message.trim() && !hasAttachments) || sending;
  const showSendError = useSendErrorModal();
  const router = useAppRouter();
  const { isWide } = useResponsiveLayout();
  const { currentUser } = useDataBank();
  const [focused, setFocused] = useState(false);
  const { inputRef, markSent, changeText } = useStaleCorrectionGuard(
    message,
    onChangeMessage,
  );

  const buildTempMessage = () => {
    if (isSendDisabled || !currentUser) return;
    const tempId = -Date.now();
    const tempMessage: APITypes.Messages.Message = {
      id: tempId,
      senderId: currentUser.id,
      content: message.trim(),
      attachments: hasAttachments
        ? attachments.map((attachment, index) => ({
            id: tempId - index,
            type: attachment.mimeType.startsWith('image/')
              ? 'image'
              : 'document',
            url: attachment.uri,
            name: attachment.name,
          }))
        : undefined,
      status: 'sent',
      createdAt: new Date().toISOString(),
      isOwn: true,
    };

    return tempMessage;
  };

  const sendMessage = async ({
    currentMessages,
    useOptimisticFallback,
    tempMessage,
    conversation,
    otherUserID,
    onNewConversation,
  }: SendMessageObject): Promise<APITypes.Messages.Message[]> => {
    let targetConversation = conversation;
    if (!targetConversation && otherUserID) {
      const startResult = await callAPI('messages$startConversation', {
        params: undefined,
        body: { userId: otherUserID.toString() },
      });
      if (startResult.status === APIStatus.success && startResult.value) {
        APISessionCache.invalidateConversations();
        targetConversation = startResult.value;
        onNewConversation(startResult.value);
        emitConversationListChange();
        router.replace(getConversationRoute(startResult.value.id, isWide));
      } else {
        onRestore(tempMessage.content, attachments);
        showSendError(startResult.status);
      }
    }
    if (!targetConversation) {
      return currentMessages.filter((m) => m.id !== tempMessage.id);
    }

    const params = { conversationId: targetConversation.id.toString() };
    const { value: sentMessage, status } = hasAttachments
      ? await callAPI('messages$sendMessageWithFile', {
          params,
          body: await buildAttachmentBody(tempMessage.content, attachments),
        })
      : await callAPI('messages$sendMessage', {
          params,
          body: { content: tempMessage.content },
        });
    if (!sentMessage) {
      onRestore(tempMessage.content, attachments);
      showSendError(status);
    }
    const confirmedMessage = sentMessage
      ? { ...sentMessage, isOwn: true }
      : null;
    if (confirmedMessage) {
      APISessionCache.invalidateConversations();
      emitConversationListChange({
        conversationId: targetConversation.id.toString(),
        lastMessage: confirmedMessage,
        unreadCount: 0,
      });
    }
    if (confirmedMessage && useOptimisticFallback) {
      return currentMessages.map((m) =>
        m.id === tempMessage.id ? confirmedMessage : m,
      );
    }

    if (confirmedMessage) {
      return upsertMessage(currentMessages, confirmedMessage, currentUser?.id);
    }

    if (useOptimisticFallback) {
      return currentMessages.filter((m) => m.id !== tempMessage.id);
    }

    return currentMessages;
  };

  const onPress = () => {
    const tempMessage = buildTempMessage();
    if (!tempMessage) return;
    markSent();
    void onSend(tempMessage, sendMessage);
  };

  return (
    <View
      style={[
        styles.inputContainer,
        {
          paddingBottom: composerBottomPadding,
          backgroundColor: colors.background.secondary,
          borderTopColor: hasAttachments
            ? 'transparent'
            : colors.border.default,
        },
      ]}
    >
      <Interactive
        accessibilityRole="button"
        style={styles.attachButton}
        hoverStyle={{ backgroundColor: colors.background.card }}
        onPress={onAttach}
        accessibilityLabel={content('chat.a11y.attach')}
      >
        <Ionicons
          name="attach"
          size={24}
          color={hasAttachments ? colors.primary[500] : colors.neutral[400]}
        />
      </Interactive>
      <Animated.View
        style={[
          styles.inputWrap,
          {
            backgroundColor: colors.background.tertiary,
            borderColor: focused
              ? withAlpha(colors.primary[500], 'intense')
              : 'transparent',
          },
          FOCUS_TRANSITION,
        ]}
      >
        <TextInput
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={[styles.input, { color: colors.text.primary }]}
          placeholder={
            hasAttachments
              ? content('chat.addMessage')
              : content('chat.typeMessage')
          }
          placeholderTextColor={colors.text.tertiary}
          value={message}
          ref={inputRef}
          onChangeText={changeText}
          onKeyPress={(event) => {
            submitOnEnter(event, () => {
              if (!isSendDisabled) onPress();
            });
          }}
          multiline
          maxLength={INPUT_LIMITS.message}
        />
      </Animated.View>
      <Interactive
        accessibilityRole="button"
        style={[
          styles.sendButton,
          { backgroundColor: colors.primary[500] },
          isSendDisabled && { backgroundColor: colors.background.tertiary },
        ]}
        pressedScale={0.88}
        onPress={onPress}
        disabled={isSendDisabled}
        accessibilityLabel={content('chat.a11y.send')}
      >
        <Ionicons
          name="send"
          size={20}
          color={isSendDisabled ? colors.neutral[500] : '#FFFFFF'}
        />
      </Interactive>
      <CharCount length={message.length} max={INPUT_LIMITS.message} />
    </View>
  );
}

export default ChatComposer;
