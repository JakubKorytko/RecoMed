import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useContent } from '@src/context/ContentContext';
import downloadFile from '@src/utils/downloadFile';
import styles from './styles';
import type { ImageViewerModalProps } from './types';

function ImageViewerModal({ image, onClose }: ImageViewerModalProps) {
  const { content } = useContent();

  return (
    <Modal
      visible={image !== null}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <Pressable
          style={[StyleSheet.absoluteFill, styles.backdrop]}
          onPress={onClose}
          accessible={false}
          tabIndex={-1}
        />
        <TouchableOpacity
          style={styles.close}
          onPress={onClose}
          accessibilityLabel={content('common.close')}
        >
          <Ionicons name="close" size={28} color="#FFFFFF" />
        </TouchableOpacity>

        {image && (
          <>
            <TouchableOpacity
              style={styles.download}
              onPress={() => void downloadFile(image.url, image.name)}
              accessibilityLabel={content('common.download')}
            >
              <Ionicons name="download-outline" size={28} color="#FFFFFF" />
            </TouchableOpacity>
            <View pointerEvents="none">
              <Image
                source={{ uri: image.url }}
                style={styles.image}
                resizeMode="contain"
              />
            </View>
            <View style={styles.info}>
              <Text style={styles.type}>{image.title}</Text>
              <Text style={styles.description}>{image.description}</Text>
            </View>
          </>
        )}
      </View>
    </Modal>
  );
}

export default ImageViewerModal;
