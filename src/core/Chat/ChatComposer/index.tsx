import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { TextInput, TouchableOpacity, View } from 'react-native';
import { shouldShowChatAttachmentAction } from '@src/utils/featureFlags';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import styles from './styles';
import type { ChatComposerProps } from './types';

function ChatComposer({
  attachment,
  message,
  sending,
  bottomInset,
  onAttach,
  onChangeMessage,
  onSend,
}: ChatComposerProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const isSendDisabled = (!message.trim() && !attachment) || sending;
  const showAttachmentButton = shouldShowChatAttachmentAction();

  return (
    <View
      style={[
        styles.inputContainer,
        {
          paddingBottom: bottomInset + Sizes.spacing.sm,
          backgroundColor: colors.background.secondary,
          borderTopColor: attachment ? 'transparent' : colors.border.default,
        },
      ]}
    >
      {showAttachmentButton ? (
        <TouchableOpacity style={styles.attachButton} onPress={onAttach}>
          <Ionicons
            name="attach"
            size={24}
            color={attachment ? colors.primary[500] : colors.neutral[400]}
          />
        </TouchableOpacity>
      ) : null}
      <TextInput
        style={[
          styles.input,
          {
            color: colors.text.primary,
            backgroundColor: colors.background.tertiary,
          },
        ]}
        placeholder={
          attachment ? content('chat.addMessage') : content('chat.typeMessage')
        }
        placeholderTextColor={colors.text.tertiary}
        value={message}
        onChangeText={onChangeMessage}
        multiline
        maxLength={1000}
      />
      <TouchableOpacity
        style={[
          styles.sendButton,
          { backgroundColor: colors.primary[500] },
          isSendDisabled && { backgroundColor: colors.background.tertiary },
        ]}
        onPress={onSend}
        disabled={isSendDisabled}
      >
        <Ionicons
          name="send"
          size={20}
          color={isSendDisabled ? colors.neutral[500] : '#FFFFFF'}
        />
      </TouchableOpacity>
    </View>
  );
}

export default ChatComposer;
