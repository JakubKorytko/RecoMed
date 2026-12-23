import React, { createElement, useState } from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import { chatFileFromBrowserFile } from '#app/Chat/pickChatFile';
import styles from './styles';
import type { FileDropZoneProps } from './types';
import type { DragEvent } from 'react';

function FileDropZone({
  children,
  onFiles,
  label,
  fill = false,
}: FileDropZoneProps) {
  const { colors } = useTheme();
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
    const files = Array.from(event.dataTransfer.files);
    if (files.length > 0) onFiles(files.map(chatFileFromBrowserFile));
  };

  return createElement(
    'div',
    {
      style: fill ? styles.zone : styles.inlineZone,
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
          {label}
        </Text>
      </View>
    ) : null,
  );
}

export default FileDropZone;
