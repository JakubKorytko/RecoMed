import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { getAttachmentIcon } from '#app/Chat/helpers';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { ChatAttachmentPreviewProps } from './types';

function ChatAttachmentPreview({
  attachment,
  onRemove,
}: ChatAttachmentPreviewProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.attachmentPreview,
        {
          backgroundColor: colors.background.secondary,
          borderTopColor: colors.border.default,
        },
      ]}
    >
      <View
        style={[
          styles.attachmentChip,
          { backgroundColor: withAlpha(colors.primary[500], 'soft') },
        ]}
      >
        <Ionicons
          name={getAttachmentIcon(
            attachment.mimeType.startsWith('image/') ? 'image' : 'document',
          )}
          size={16}
          color={colors.primary[500]}
        />
        <Text
          style={[styles.attachmentName, { color: colors.primary[500] }]}
          numberOfLines={1}
        >
          {attachment.name}
        </Text>
        <TouchableOpacity
          onPress={onRemove}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="close-circle" size={18} color={colors.neutral[400]} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default ChatAttachmentPreview;
