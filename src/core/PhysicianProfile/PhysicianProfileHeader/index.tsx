import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import useSpecialty from '@src/utils/useSpecialty';
import Interactive from '@components/Interactive';
import Avatar from '@components/Avatar';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import withAlpha from '@src/theme/withAlpha';
import useConfirmPress from '#app/Profile/ProfileMenu/useConfirmPress';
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
  const { specialtyLabel } = useSpecialty();
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();
  const actionButtonLayoutStyle = isWide
    ? styles.actionButtonWide
    : styles.actionButtonCompact;
  const block = useConfirmPress(() => onBlockToggle?.());
  const blockKey = block.armed
    ? 'physician.blockUser.confirmBlock'
    : 'physician.blockUser.block';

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

      {specialtyLabel(physician.specialization) ? (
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
            {specialtyLabel(physician.specialization)}
          </Text>
        </View>
      ) : null}

      <View style={styles.hospitalRow}>
        <Ionicons
          name="business-outline"
          size={16}
          color={colors.neutral[400]}
        />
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
          <Interactive
            style={[
              styles.messageButton,
              actionButtonLayoutStyle,
              styles.messageButtonFull,
              {
                borderColor: colors.primary[500],
                backgroundColor: withAlpha(colors.primary[500], 'subtle'),
              },
            ]}
            hoverStyle={{
              backgroundColor: withAlpha(colors.primary[500], 'soft'),
            }}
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
          </Interactive>
          {canBlockUser ? (
            <Interactive
              style={[
                styles.reportButton,
                actionButtonLayoutStyle,
                { borderColor: colors.border.default },
              ]}
              hoverStyle={{
                borderColor: colors.error,
                backgroundColor: withAlpha(colors.error, 'subtle'),
              }}
              onPress={isBlocked ? onBlockToggle : block.press}
            >
              {({ hovered }) => (
                <>
                  <Ionicons
                    name="ban-outline"
                    size={20}
                    color={hovered ? colors.error : colors.text.tertiary}
                  />
                  <Text
                    style={[
                      styles.reportButtonText,
                      { color: hovered ? colors.error : colors.text.secondary },
                    ]}
                  >
                    {content(
                      isBlocked ? 'physician.blockUser.unblock' : blockKey,
                    )}
                  </Text>
                </>
              )}
            </Interactive>
          ) : null}
          <Interactive
            style={[
              styles.reportButton,
              actionButtonLayoutStyle,
              { borderColor: colors.border.default },
            ]}
            hoverStyle={{
              borderColor: colors.error,
              backgroundColor: withAlpha(colors.error, 'subtle'),
            }}
            onPress={onReport}
          >
            {({ hovered }) => (
              <>
                <Ionicons
                  name="flag-outline"
                  size={20}
                  color={hovered ? colors.error : colors.text.tertiary}
                />
                <Text
                  style={[
                    styles.reportButtonText,
                    { color: hovered ? colors.error : colors.text.secondary },
                  ]}
                >
                  {content('physician.report')}
                </Text>
              </>
            )}
          </Interactive>
          {canBanUser ? (
            <Interactive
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
            </Interactive>
          ) : null}
          <Interactive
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
          </Interactive>
        </View>
      )}
    </View>
  );
}

export default PhysicianProfileHeader;
