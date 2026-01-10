import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Sizes from '@src/theme/sizes';
import styles from './styles';

type ReplyInputProps = {
  value: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
};

function ReplyInput({ value, onChangeText, onSend }: ReplyInputProps) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View
      style={[
        styles.container,
        {
          paddingBottom: insets.bottom + Sizes.spacing.sm,
          backgroundColor: colors.background.secondary,
          borderTopColor: colors.border.default,
        },
      ]}
    >
      <TextInput
        style={[
          styles.input,
          {
            color: colors.text.primary,
            backgroundColor: colors.background.tertiary,
          },
        ]}
        placeholder={content('discussions.addReply')}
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
  );
}

export default ReplyInput;
