import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { getAttachmentIcon } from '#app/Chat/helpers';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { ChatAttachmentPreviewProps } from './types';

function ChatAttachmentPreview({
  attachments,
  onRemove,
}: ChatAttachmentPreviewProps) {
  const { colors } = useTheme();

  if (attachments.length === 0) return null;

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
      {attachments.map((attachment, index) => (
        <View
          key={`${attachment.uri}-${index}`}
          style={[
            styles.attachmentChip,
            { backgroundColor: withAlpha(colors.primary[500], 'soft') },
          ]}
        >
          {attachment.mimeType.startsWith('image/') ? (
            <Image source={{ uri: attachment.uri }} style={styles.thumbnail} />
          ) : (
            <Ionicons
              name={getAttachmentIcon('document')}
              size={16}
              color={colors.primary[500]}
            />
          )}
          <Text
            style={[styles.attachmentName, { color: colors.primary[500] }]}
            numberOfLines={1}
          >
            {attachment.name}
          </Text>
          <TouchableOpacity
            accessibilityRole="button"
            onPress={() => onRemove(index)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons
              name="close-circle"
              size={18}
              color={colors.neutral[400]}
            />
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
}

export default ChatAttachmentPreview;
