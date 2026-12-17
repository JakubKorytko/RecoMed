import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import ScrollView from '@components/ScrollView';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { CaseImagesProps } from './types';

function CaseImages({ images, onImagePress }: CaseImagesProps) {
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const imageTypeLabels = contentGroup('cases.imageTypeLabels');

  if (images.length === 0) {
    return null;
  }

  return (
    <Card style={styles.card} variant="flat">
      <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
        {content('cases.medicalImages', images.length)}
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={true}
        scrollBarPadding={20}
      >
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
