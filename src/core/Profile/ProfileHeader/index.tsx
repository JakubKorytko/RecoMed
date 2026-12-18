import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import Avatar from '@components/Avatar';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import Interactive from '@components/Interactive';
import styles from './styles';
import type { ProfileHeaderProps } from './types';
import type { ViewStyle } from 'react-native';

const BADGE_POP: ViewStyle = {
  transitionProperty: 'transform',
  transitionDuration: 160,
};

const SPEC_FLASH: ViewStyle = {
  animationName: {
    '0%': { transform: [{ scale: 1 }] },
    '40%': { transform: [{ scale: 1.08 }] },
    '100%': { transform: [{ scale: 1 }] },
  },
  animationDuration: '600ms',
  animationDelay: '700ms',
  animationIterationCount: 1,
};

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
      <Interactive
        style={styles.avatarContainer}
        hoverScale={1.05}
        pressedScale={0.97}
        onPress={onEditAvatar}
        accessibilityLabel={content('profile.menuItems.editProfile')}
      >
        {({ hovered }) => (
          <>
            <Avatar
              name={currentUser.name}
              uri={currentUser.avatar}
              size="xl"
              isOnline
              showStatus
            />
            <Animated.View
              style={[
                styles.editAvatarButton,
                {
                  backgroundColor: colors.primary[500],
                  borderColor: colors.background.primary,
                },
                BADGE_POP,
                { transform: [{ scale: hovered ? 1.25 : 1 }] },
              ]}
            >
              <Ionicons name="camera" size={16} color="#FFFFFF" />
            </Animated.View>
          </>
        )}
      </Interactive>

      <Text style={[styles.userName, { color: colors.text.primary }]}>
        {currentUser.name}
      </Text>

      <View style={styles.credentialsRow}>
        {currentUser.credentials.map((cred, index) => (
          <Animated.View
            key={index}
            entering={ZoomIn.delay(350 + index * 90).duration(260)}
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
          </Animated.View>
        ))}
      </View>

      <Animated.View
        style={[
          styles.specializationBadge,
          { backgroundColor: withAlpha(specColor, 'medium') },
          SPEC_FLASH,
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
      </Animated.View>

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
