import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, Text, View } from 'react-native';
import ImageViewerModal from '@components/ImageViewerModal';
import Interactive from '@components/Interactive';
import downloadFile from '@src/utils/downloadFile';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import { getAttachmentIcon } from '#app/Chat/helpers';
import styles from './styles';
import type { ChatMessageAttachmentsProps } from './types';
import type { ViewedImage } from '@components/ImageViewerModal/types';

function ChatMessageAttachments({ attachments }: ChatMessageAttachmentsProps) {
  const { colors } = useTheme();
  const [viewed, setViewed] = useState<ViewedImage | null>(null);

  return (
    <View style={styles.list}>
      {attachments.map((attachment) => (
        <Interactive
          key={attachment.id}
          accessibilityLabel={attachment.name}
          onPress={() => {
            if (attachment.type === 'image') setViewed(attachment);
            else void downloadFile(attachment.url, attachment.name);
          }}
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
      <ImageViewerModal image={viewed} onClose={() => setViewed(null)} />
    </View>
  );
}

export default ChatMessageAttachments;
