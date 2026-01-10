import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, Modal, Text, TouchableOpacity, View } from 'react-native';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { ContentPrimitiveValue } from '@src/content/types';

type ImageViewerModalProps = {
  visible: boolean;
  image: {
    uri: string;
    type: keyof ContentPrimitiveValue<'cases.imageTypeLabels'>;
    description: string;
  } | null;
  onClose: () => void;
};

function ImageViewerModal({ visible, image, onClose }: ImageViewerModalProps) {
  const { contentGroup } = useContent();
  const imageTypeLabels = contentGroup('cases.imageTypeLabels');

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <TouchableOpacity style={styles.close} onPress={onClose}>
          <Ionicons name="close" size={28} color="#FFFFFF" />
        </TouchableOpacity>

        {image && (
          <>
            <Image
              source={{ uri: image.uri }}
              style={styles.image}
              resizeMode="contain"
            />
            <View style={styles.info}>
              <Text style={styles.type}>
                {imageTypeLabels[image.type] || image.type}
              </Text>
              <Text style={styles.description}>{image.description}</Text>
            </View>
          </>
        )}
      </View>
    </Modal>
  );
}

export default ImageViewerModal;
