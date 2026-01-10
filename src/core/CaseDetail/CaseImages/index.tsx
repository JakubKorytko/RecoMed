import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { ContentPrimitiveValue } from '@src/content/types';

type CaseImage = {
  id: string;
  url: string;
  type: keyof ContentPrimitiveValue<'cases.imageTypeLabels'>;
  description: string;
};

type CaseImagesProps = {
  images: CaseImage[];
  onImagePress: (image: CaseImage) => void;
};

function CaseImages({ images, onImagePress }: CaseImagesProps) {
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const imageTypeLabels = contentGroup('cases.imageTypeLabels');

  if (images.length === 0) {
    return null;
  }

  return (
    <Card style={styles.card}>
      <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
        {content('cases.medicalImages', images.length)}
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {images.map((image) => (
          <TouchableOpacity
            key={image.id}
            style={styles.container}
            onPress={() => onImagePress(image)}
            activeOpacity={0.8}
          >
            <View
              style={[
                styles.placeholder,
                { backgroundColor: colors.background.secondary },
              ]}
            >
              <Image
                source={{ uri: image.url }}
                style={styles.thumbnail}
                resizeMode="cover"
              />
              <View style={styles.overlay}>
                <Ionicons name="expand-outline" size={20} color="#FFFFFF" />
              </View>
              <View style={styles.typeLabel}>
                <Text style={styles.typeText}>
                  {imageTypeLabels[image.type] || image.type}
                </Text>
              </View>
            </View>
            <Text
              style={[styles.description, { color: colors.text.secondary }]}
              numberOfLines={2}
            >
              {image.description}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </Card>
  );
}

export default CaseImages;
