import React, { createElement, useState } from 'react';
import { Text, View } from 'react-native';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import { chatFileFromBrowserFile } from '#app/Chat/pickChatFile';
import styles from './styles';
import type { ChatDropZoneProps } from './types';
import type { DragEvent } from 'react';

function ChatDropZone({ children, onFile }: ChatDropZoneProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const [dragging, setDragging] = useState(false);

  const hasFiles = (event: DragEvent) =>
    event.dataTransfer.types.includes('Files');

  const handleDragOver = (event: DragEvent) => {
    if (!hasFiles(event)) return;
    event.preventDefault();
    setDragging(true);
  };

  const handleDrop = (event: DragEvent) => {
    if (!hasFiles(event)) return;
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files.item(0);
    if (file) onFile(chatFileFromBrowserFile(file));
  };

  return createElement(
    'div',
    {
      style: styles.zone,
      onDragOver: handleDragOver,
      onDragLeave: () => setDragging(false),
      onDrop: handleDrop,
    },
    children,
    dragging ? (
      <View
        pointerEvents="none"
        style={[
          styles.overlay,
          {
            backgroundColor: withAlpha(colors.background.primary, 'intense'),
            borderColor: colors.primary[500],
          },
        ]}
      >
        <Text style={[styles.overlayText, { color: colors.primary[500] }]}>
          {content('chat.dropToAttach')}
        </Text>
      </View>
    ) : null,
  );
}

export default ChatDropZone;
