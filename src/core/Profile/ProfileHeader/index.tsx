import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Avatar from '@components/Avatar';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { ProfileHeaderProps } from './types';

function ProfileHeader({
  currentUser,
  onEditAvatar,
  alignLeft = false,
}: ProfileHeaderProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  const specColor =
    colors.specializations[currentUser.specialization] || colors.primary[500];

  return (
    <View style={[styles.container, alignLeft ? styles.containerWide : null]}>
      <View style={styles.avatarContainer}>
        <Avatar
          name={currentUser.name}
          uri={currentUser.avatar}
          size="xl"
          isOnline
          showStatus
        />
        <TouchableOpacity
          style={[
            styles.editAvatarButton,
            {
              backgroundColor: colors.primary[500],
              borderColor: colors.background.primary,
            },
          ]}
          onPress={onEditAvatar}
        >
          <Ionicons name="camera" size={16} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <Text style={[styles.userName, { color: colors.text.primary }]}>
        {currentUser.name}
      </Text>

      <View style={styles.credentialsRow}>
        {currentUser.credentials.map((cred, index) => (
          <View
            key={index}
            style={[
              styles.credentialBadge,
              { backgroundColor: colors.background.tertiary },
            ]}
          >
            <Text
              style={[styles.credentialText, { color: colors.text.secondary }]}
            >
              {cred}
            </Text>
          </View>
        ))}
      </View>

      <View
        style={[
          styles.specializationBadge,
          { backgroundColor: withAlpha(specColor, 'medium') },
        ]}
      >
        <View
          style={[styles.specializationDot, { backgroundColor: specColor }]}
        />
        <Text style={[styles.specializationText, { color: specColor }]}>
          {String(currentUser.specialization) === 'none'
            ? ''
            : currentUser.specialization.charAt(0).toUpperCase() +
              currentUser.specialization.slice(1)}
        </Text>
        <Text style={[styles.experienceText, { color: colors.text.tertiary }]}>
          {content('profile.years', currentUser.yearsOfExperience)}
        </Text>
      </View>

      <View style={styles.hospitalRow}>
        <Ionicons name="medical" size={14} color={colors.neutral[400]} />
        <Text style={[styles.hospitalText, { color: colors.text.secondary }]}>
          {currentUser.hospital}
        </Text>
      </View>
    </View>
  );
}

export default ProfileHeader;
