import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Avatar from '@components/Avatar';
import { shouldShowProfileFollowAction } from '@src/utils/featureFlags';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { PhysicianProfileHeaderProps } from './types';

function PhysicianProfileHeader({
  physician,
  specColor,
  isOwnProfile,
  isFollowing,
  canBanUser,
  isUserBanned,
  canBlockUser,
  isBlocked,
  onMessage,
  onReport,
  onBanUser,
  onBlockToggle,
  onFollow,
}: PhysicianProfileHeaderProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();
  const showExtendedProfile = shouldShowProfileFollowAction();
  const actionButtonLayoutStyle = isWide
    ? styles.actionButtonWide
    : styles.actionButtonCompact;

  return (
    <View
      style={[styles.profileHeader, isWide ? styles.profileHeaderWide : null]}
    >
      <Avatar
        name={physician.name}
        uri={physician.avatar}
        size="xl"
        isOnline={physician.isOnline}
        showStatus
      />
      <Text style={[styles.name, { color: colors.text.primary }]}>
        {physician.name}
      </Text>

      <View style={styles.credentialsRow}>
        {physician.credentials.map((cred, index) => (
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
          {physician.specialization.charAt(0).toUpperCase() +
            physician.specialization.slice(1)}
        </Text>
      </View>

      <View style={styles.hospitalRow}>
        <Ionicons name="medical" size={16} color={colors.neutral[400]} />
        <Text style={[styles.hospitalText, { color: colors.text.secondary }]}>
          {physician.hospital}
        </Text>
      </View>

      <Text style={[styles.experience, { color: colors.text.tertiary }]}>
        {content('physician.yearsOfExperience', physician.yearsOfExperience)}
      </Text>

      {!isOwnProfile && (
        <View
          style={[styles.actionsRow, isWide ? styles.actionsRowWide : null]}
        >
          <TouchableOpacity
            style={[
              styles.messageButton,
              actionButtonLayoutStyle,
              { borderColor: colors.primary[500] },
            ]}
            onPress={onMessage}
          >
            <Ionicons
              name="chatbubble-outline"
              size={20}
              color={colors.primary[500]}
            />
            <Text
              style={[styles.messageButtonText, { color: colors.primary[500] }]}
            >
              {content('physician.message')}
            </Text>
          </TouchableOpacity>
          {canBlockUser ? (
            <TouchableOpacity
              style={[
                styles.reportButton,
                actionButtonLayoutStyle,
                { borderColor: colors.error },
              ]}
              onPress={onBlockToggle}
            >
              <Ionicons name="ban-outline" size={20} color={colors.error} />
              <Text style={[styles.reportButtonText, { color: colors.error }]}>
                {isBlocked
                  ? content('physician.blockUser.unblock')
                  : content('physician.blockUser.block')}
              </Text>
            </TouchableOpacity>
          ) : null}
          <TouchableOpacity
            style={[
              styles.reportButton,
              actionButtonLayoutStyle,
              { borderColor: colors.error },
            ]}
            onPress={onReport}
          >
            <Ionicons name="flag-outline" size={20} color={colors.error} />
            <Text style={[styles.reportButtonText, { color: colors.error }]}>
              {content('physician.report')}
            </Text>
          </TouchableOpacity>
          {canBanUser ? (
            <TouchableOpacity
              style={[
                styles.banButton,
                actionButtonLayoutStyle,
                {
                  backgroundColor: isUserBanned ? colors.success : colors.error,
                },
              ]}
              onPress={onBanUser}
            >
              <Ionicons
                name={isUserBanned ? 'lock-open-outline' : 'ban-outline'}
                size={20}
                color="#FFFFFF"
              />
              <Text style={styles.banButtonText}>
                {isUserBanned
                  ? content('moderation.unBanUser')
                  : content('moderation.banUser')}
              </Text>
            </TouchableOpacity>
          ) : null}
          {showExtendedProfile ? (
            <TouchableOpacity
              style={[
                styles.followButton,
                actionButtonLayoutStyle,
                { backgroundColor: colors.primary[500] },
                isFollowing && { backgroundColor: colors.success },
              ]}
              onPress={onFollow}
            >
              <Ionicons
                name={isFollowing ? 'checkmark' : 'person-add-outline'}
                size={20}
                color="#FFFFFF"
              />
              <Text style={styles.followButtonText}>
                {isFollowing
                  ? content('physician.following')
                  : content('physician.follow')}
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>
      )}
    </View>
  );
}

export default PhysicianProfileHeader;
