import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Card from '@components/Card';
import ListItem from '@components/ListItem';
import SectionTitle from '@components/SectionTitle';
import { useTheme } from '@src/context/ThemeContext';
import { useCaseNew } from '#app/CaseNew/Context';
import styles from './styles';

function ImageUploadSection() {
  const { colors } = useTheme();
  const { labels, state, imageTypeIcons, actions } = useCaseNew();

  return (
    <View style={styles.section}>
      <SectionTitle title={labels.imagesTitle} />
      <TouchableOpacity
        style={[
          styles.imageUploadButton,
          {
            backgroundColor: colors.background.secondary,
            borderColor: colors.border.default,
          },
        ]}
        onPress={actions.handleUploadImage}
      >
        <Ionicons
          name="cloud-upload-outline"
          size={32}
          color={colors.neutral[400]}
        />
        <Text
          style={[styles.imageUploadText, { color: colors.text.secondary }]}
        >
          {labels.uploadLabel}
        </Text>
        <Text style={[styles.imageUploadHint, { color: colors.text.tertiary }]}>
          {labels.uploadHint}
        </Text>
      </TouchableOpacity>

      {state.uploadedImages.length > 0 && (
        <Card style={styles.uploadedImagesCard}>
          {state.uploadedImages.map((image, index) => (
            <ListItem
              key={image.id}
              icon={imageTypeIcons[image.type] || 'image-outline'}
              iconColor={colors.primary[500]}
              iconBackground={colors.primary[500] + '20'}
              title={image.name}
              subtitle={image.type.toUpperCase()}
              showChevron={false}
              showBorder={index < state.uploadedImages.length - 1}
              rightElement={
                <TouchableOpacity
                  onPress={() => actions.removeImage(image.id)}
                  style={styles.removeButton}
                >
                  <Ionicons
                    name="close-circle"
                    size={24}
                    color={colors.error}
                  />
                </TouchableOpacity>
              }
            />
          ))}
        </Card>
      )}
    </View>
  );
}

export default ImageUploadSection;
