import React from 'react';
import { ScrollView, View } from 'react-native';
import ApiStatusView from '@components/ApiStatusView';
import { APIStatus } from '@api';
import ProfileHeader from '#app/Profile/ProfileHeader';
import ProfileStats from '#app/Profile/ProfileStats';
import ProfileBio from '#app/Profile/ProfileBio';
import ProfileMenu from '#app/Profile/ProfileMenu';
import styles from './styles';
import type { ProfileScreenData } from './types';

function ProfileCompact({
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
}: ProfileScreenData) {
  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.contentInner}>
        <ApiStatusView
          status={safeUser ? APIStatus.success : userStatus}
          placeholderItemStyle={{ minHeight: 220, borderRadius: 18 }}
          placeholderContainerStyle={{ paddingHorizontal: 16 }}
        >
          {safeUser ? (
            <ProfileHeader currentUser={safeUser} onEditAvatar={onEditAvatar} />
          ) : null}
        </ApiStatusView>
        <ApiStatusView
          status={safeUser ? statsStatus : userStatus}
          placeholderItemStyle={{ minHeight: 96, borderRadius: 18 }}
          placeholderContainerStyle={{ paddingHorizontal: 16 }}
        >
          {stats ? <ProfileStats stats={stats} /> : null}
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
                showExtendedProfile ? onVerification : onDataProtectionInfo
              }
              onChangePassword={onChangePassword}
              onDeleteAccount={onDeleteAccount}
              onDataProtectionInfo={onDataProtectionInfo}
              onSignOut={onSignOut}
            />
          ) : null}
        </ApiStatusView>
      </View>
    </ScrollView>
  );
}

export default ProfileCompact;
