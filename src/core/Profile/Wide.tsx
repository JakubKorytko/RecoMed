import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import ApiStatusView from '@components/ApiStatusView';
import { APIStatus } from '@api';
import ProfileHeader from '#app/Profile/ProfileHeader';
import ProfileStats from '#app/Profile/ProfileStats';
import ProfileBio from '#app/Profile/ProfileBio';
import ProfileMenu from '#app/Profile/ProfileMenu';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { ProfileScreenData } from './types';

function ProfileWide({
  safeUser,
  userStatus,
  stats,
  statsStatus,
  notificationsEnabled,
  selectedLanguage,
  showExtendedProfile,
  onEditAvatar,
  onEditBio,
  onNotificationsToggle,
  onDarkModeToggle,
  onLanguageSelect,
  onVerification,
  onChangePassword,
  onDeleteAccount,
  onDataProtectionInfo,
  onSignOut,
  footer,
}: ProfileScreenData) {
  const { colors } = useTheme();

  return (
    <View style={styles.widePage}>
      <View style={styles.contentInnerWide}>
        <View style={styles.wideShell}>
          <View style={styles.leftColumn}>
            <ApiStatusView
              status={safeUser ? APIStatus.success : userStatus}
              placeholderItemStyle={{ minHeight: 220, borderRadius: 18 }}
              placeholderContainerStyle={{ paddingHorizontal: 16 }}
            >
              {safeUser ? (
                <ProfileHeader
                  currentUser={safeUser}
                  onEditAvatar={onEditAvatar}
                  alignLeft
                />
              ) : null}
            </ApiStatusView>
            <ApiStatusView
              status={safeUser ? APIStatus.success : userStatus}
              placeholderItemStyle={{ minHeight: 120, borderRadius: 18 }}
              placeholderContainerStyle={{ paddingHorizontal: 16 }}
            >
              {safeUser ? (
                <ProfileBio bio={safeUser.bio} onEdit={onEditBio} />
              ) : null}
            </ApiStatusView>
            <ApiStatusView
              status={safeUser ? statsStatus : userStatus}
              placeholderItemStyle={{ minHeight: 96, borderRadius: 18 }}
              placeholderContainerStyle={{ paddingHorizontal: 16 }}
            >
              {stats ? <ProfileStats stats={stats} /> : null}
            </ApiStatusView>
            <Text style={[styles.footerWide, { color: colors.text.tertiary }]}>
              {footer}
            </Text>
          </View>
          <View style={styles.rightColumn}>
            <ScrollView
              style={styles.rightScrollView}
              contentContainerStyle={styles.rightScrollContent}
              showsVerticalScrollIndicator={false}
            >
              <ApiStatusView
                status={safeUser ? APIStatus.success : userStatus}
                placeholderItemStyle={{ minHeight: 260, borderRadius: 18 }}
                placeholderContainerStyle={{ paddingHorizontal: 16 }}
              >
                {safeUser ? (
                  <ProfileMenu
                    notificationsEnabled={notificationsEnabled}
                    selectedLanguage={selectedLanguage}
                    currentUserRole={safeUser.role}
                    onNotificationsToggle={onNotificationsToggle}
                    onDarkModeToggle={onDarkModeToggle}
                    onLanguageSelect={onLanguageSelect}
                    onVerification={
                      showExtendedProfile
                        ? onVerification
                        : onDataProtectionInfo
                    }
                    onChangePassword={onChangePassword}
                    onDeleteAccount={onDeleteAccount}
                    onDataProtectionInfo={onDataProtectionInfo}
                    onSignOut={onSignOut}
                    isWideLayout
                    showFooter={false}
                  />
                ) : null}
              </ApiStatusView>
            </ScrollView>
          </View>
        </View>
      </View>
    </View>
  );
}

export default ProfileWide;
