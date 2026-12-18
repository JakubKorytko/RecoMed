import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Card from '@components/Card';
import ListItem from '@components/ListItem';
import SectionTitle from '@components/SectionTitle';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import { useCaseNew } from '#app/CaseNew/Context';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { UploadedImage } from '#app/CaseNew/types';

function ImageUploadSection() {
  const { colors } = useTheme();
  const { content } = useContent();
  const { labels, state, imageTypeIcons, actions } = useCaseNew();

  const getIconColor = ({ status, markedForRemoval }: UploadedImage) => {
    if (status === 'failed' || markedForRemoval) return colors.error;
    return colors.primary[500];
  };

  const getImageSubtitle = ({ type, status, progress }: UploadedImage) => {
    switch (status) {
      case 'failed':
        return content('common.uploadFailedTitle');
      case 'uploading':
        return `${content('common.uploading')} ${Math.round((progress ?? 0) * 100)}%`;
      case 'pending':
        return content('common.queued');
      default:
        return type.toUpperCase();
    }
  };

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
              icon={imageTypeIcons[image.type]}
              iconColor={getIconColor(image)}
              iconBackground={withAlpha(getIconColor(image), 'medium')}
              title={image.name}
              subtitle={getImageSubtitle(image)}
              showChevron={false}
              showBorder={index < state.uploadedImages.length - 1}
              containerStyle={
                image.markedForRemoval ? styles.removedItem : undefined
              }
              rightElement={
                <View style={styles.actionRow}>
                  <TouchableOpacity
                    onPress={() => actions.removeImage(image.id)}
                    style={styles.actionButton}
                  >
                    <Ionicons
                      name={
                        image.markedForRemoval
                          ? 'refresh-outline'
                          : 'close-circle-outline'
                      }
                      size={22}
                      color={
                        image.markedForRemoval ? colors.success : colors.error
                      }
                    />
                  </TouchableOpacity>
                  {image.status === 'existing' && !image.markedForRemoval ? (
                    <TouchableOpacity
                      onPress={() => actions.replaceImage(image.id)}
                      style={styles.actionButton}
                    >
                      <Ionicons
                        name="swap-horizontal-outline"
                        size={22}
                        color={colors.primary[500]}
                      />
                    </TouchableOpacity>
                  ) : null}
                </View>
              }
            />
          ))}
        </Card>
      )}
    </View>
  );
}

export default ImageUploadSection;
