import { Ionicons } from '@expo/vector-icons';
import { useLayoutEffect, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Avatar from '@components/Avatar';
import Interactive from '@components/Interactive';
import submitOnEnter from '@src/utils/submitOnEnter';
import { useDataBank } from '@src/context/DataBankContext';
import { FOCUS_TRANSITION } from '@src/theme/animations';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import useComposerBottomPadding from '@src/utils/useComposerBottomPadding';
import withAlpha from '@src/theme/withAlpha';
import CharCount from '@components/CharCount';
import INPUT_LIMITS from '@src/constants/inputLimits';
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
  const { currentUser } = useDataBank();
  const [focused, setFocused] = useState(false);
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
        {currentUser ? (
          <View style={styles.avatar}>
            <Avatar
              name={currentUser.name}
              uri={currentUser.avatar}
              size="sm"
            />
          </View>
        ) : null}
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
            ref={setTextInput}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            style={[styles.input, { color: colors.text.primary }]}
            placeholder={
              replyingToName
                ? content('discussions.replyTo', { name: replyingToName })
                : content('discussions.addReply')
            }
            placeholderTextColor={colors.text.tertiary}
            value={value}
            maxLength={INPUT_LIMITS.discussion}
            onChangeText={onChangeText}
            onKeyPress={(event) => {
              submitOnEnter(event, () => {
                if (value.trim()) onSend();
              });
            }}
            multiline
          />
        </Animated.View>
        <Interactive
          style={[
            styles.sendButton,
            { backgroundColor: colors.primary[500] },
            !value.trim() && { backgroundColor: colors.background.tertiary },
          ]}
          pressedScale={0.88}
          onPress={onSend}
          disabled={!value.trim()}
          accessibilityLabel={content('discussions.sendReply')}
        >
          <Ionicons
            name="send"
            size={20}
            color={value.trim() ? '#FFFFFF' : colors.neutral[500]}
          />
        </Interactive>
      </View>
      <CharCount length={value.length} max={INPUT_LIMITS.discussion} />
    </View>
  );
}

export default ReplyInput;
