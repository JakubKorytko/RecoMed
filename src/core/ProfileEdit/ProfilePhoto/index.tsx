import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Avatar from '@components/Avatar';
import FileDropZone from '@components/FileDropZone';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import { useProfileEdit } from '#app/ProfileEdit/Context';
import useSectionCardStyle from '#app/ProfileEdit/useSectionCardStyle';
import styles from './styles';

function ProfilePhoto() {
  const { colors } = useTheme();
  const { content } = useContent();
  const { labels, currentUser, form, actions, ui } = useProfileEdit();

  const cardStyle = useSectionCardStyle();

  return (
    <FileDropZone
      label={content('common.dropImages')}
      onFiles={actions.dropPhoto}
    >
      <View style={[styles.photoSection, cardStyle]}>
        <View style={styles.avatarContainer}>
          <Avatar name={form.name} uri={currentUser.avatar} size="xl" />
          <TouchableOpacity
            style={[
              styles.changePhotoButton,
              {
                backgroundColor: colors.primary[500],
                borderColor: colors.background.primary,
                opacity: ui.photoUploading ? 0.75 : 1,
              },
            ]}
            onPress={actions.handleChangePhoto}
            disabled={ui.photoUploading}
          >
            <Ionicons name="camera" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
        {ui.photoUploading ? (
          <View style={styles.progressContainer}>
            <View
              style={[
                styles.progressTrack,
                { backgroundColor: colors.background.secondary },
              ]}
            >
              <View
                style={[
                  styles.progressFill,
                  {
                    backgroundColor: colors.primary[500],
                    width: `${Math.round(ui.photoUploadProgress * 100)}%`,
                  },
                ]}
              />
            </View>
            <Text
              style={[styles.progressText, { color: colors.text.secondary }]}
            >
              {labels.saving} {Math.round(ui.photoUploadProgress * 100)}%
            </Text>
          </View>
        ) : null}
        <TouchableOpacity
          onPress={actions.handleChangePhoto}
          disabled={ui.photoUploading}
        >
          <Text
            style={[styles.changePhotoText, { color: colors.primary[500] }]}
          >
            {labels.changePhoto}
          </Text>
        </TouchableOpacity>
      </View>
    </FileDropZone>
  );
}

export default ProfilePhoto;
