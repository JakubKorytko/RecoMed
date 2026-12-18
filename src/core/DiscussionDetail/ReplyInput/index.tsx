import { Ionicons } from '@expo/vector-icons';
import { useLayoutEffect, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import useComposerBottomPadding from '@src/utils/useComposerBottomPadding';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type React from 'react';
import type { ReplyInputProps } from './types';

function ReplyInput({
  value,
  replyingToName,
  onChangeText,
  onClearReplyingTo,
  onSend,
}: ReplyInputProps) {
  const composerBottomPadding = useComposerBottomPadding();
  const { colors } = useTheme();
  const { content } = useContent();
  const [textInput, setTextInput] = useState<React.ComponentRef<
    typeof TextInput
  > | null>(null);

  useLayoutEffect(() => {
    if (!replyingToName) {
      return;
    }
    const frame = requestAnimationFrame(() => {
      textInput?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [replyingToName, textInput]);

  return (
    <View
      style={[
        styles.wrapper,
        {
          paddingBottom: composerBottomPadding,
          backgroundColor: colors.background.secondary,
          borderTopColor: colors.border.default,
        },
      ]}
    >
      {replyingToName ? (
        <View
          style={[
            styles.replyingToBar,
            { backgroundColor: withAlpha(colors.primary[500], 'soft') },
          ]}
        >
          <Text style={[styles.replyingToText, { color: colors.primary[500] }]}>
            {content('discussions.replyingTo', { name: replyingToName })}
          </Text>
          <TouchableOpacity onPress={() => onClearReplyingTo?.()}>
            <Ionicons name="close" size={18} color={colors.text.tertiary} />
          </TouchableOpacity>
        </View>
      ) : null}
      <View style={styles.container}>
        <TextInput
          ref={setTextInput}
          style={[
            styles.input,
            {
              color: colors.text.primary,
              backgroundColor: colors.background.tertiary,
            },
          ]}
          placeholder={
            replyingToName
              ? content('discussions.replyTo', { name: replyingToName })
              : content('discussions.addReply')
          }
          placeholderTextColor={colors.text.tertiary}
          value={value}
          onChangeText={onChangeText}
          multiline
        />
        <TouchableOpacity
          style={[
            styles.sendButton,
            { backgroundColor: colors.primary[500] },
            !value.trim() && { backgroundColor: colors.background.tertiary },
          ]}
          onPress={onSend}
          disabled={!value.trim()}
        >
          <Ionicons
            name="send"
            size={20}
            color={value.trim() ? '#FFFFFF' : colors.neutral[500]}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default ReplyInput;
