import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, Linking, Text, View } from 'react-native';
import Interactive from '@components/Interactive';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import { getAttachmentIcon } from '#app/Chat/helpers';
import styles from './styles';
import type { ChatMessageAttachmentsProps } from './types';

function ChatMessageAttachments({ attachments }: ChatMessageAttachmentsProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.list}>
      {attachments.map((attachment) => (
        <Interactive
          key={attachment.id}
          accessibilityLabel={attachment.name}
          onPress={() => void Linking.openURL(attachment.url)}
        >
          {attachment.type === 'image' ? (
            <Image
              source={{ uri: attachment.url }}
              style={styles.image}
              resizeMode="cover"
            />
          ) : (
            <View
              style={[
                styles.file,
                { backgroundColor: withAlpha(colors.primary[500], 'soft') },
              ]}
            >
              <Ionicons
                name={getAttachmentIcon(attachment.type)}
                size={18}
                color={colors.primary[500]}
              />
              <Text
                style={[styles.fileName, { color: colors.primary[500] }]}
                numberOfLines={1}
              >
                {attachment.name}
              </Text>
            </View>
          )}
        </Interactive>
      ))}
    </View>
  );
}

export default ChatMessageAttachments;
