import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Avatar from '@components/Avatar';
import { useTheme } from '@src/context/ThemeContext';
import { useProfileEdit } from '#app/ProfileEdit/Context';
import styles from './styles';

function ProfilePhoto() {
  const { colors } = useTheme();
  const { labels, currentUser, form, actions } = useProfileEdit();

  return (
    <View style={styles.photoSection}>
      <View style={styles.avatarContainer}>
        <Avatar name={form.name} uri={currentUser.avatar} size="xl" />
        <TouchableOpacity
          style={[
            styles.changePhotoButton,
            {
              backgroundColor: colors.primary[500],
              borderColor: colors.background.primary,
            },
          ]}
          onPress={actions.handleChangePhoto}
        >
          <Ionicons name="camera" size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
      <TouchableOpacity onPress={actions.handleChangePhoto}>
        <Text style={[styles.changePhotoText, { color: colors.primary[500] }]}>
          {labels.changePhoto}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default ProfilePhoto;
