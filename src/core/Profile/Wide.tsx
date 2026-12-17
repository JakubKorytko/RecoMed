import React from 'react';
import { Text, View } from 'react-native';
import ScrollView from '@components/ScrollView';
import ApiStatusView from '@components/ApiStatusView';
import ApiStatusGroup from '@components/ApiStatusGroup';
import { APIStatus } from '@api';
import ProfileHeader from '#app/Profile/ProfileHeader';
import ProfileStats from '#app/Profile/ProfileStats';
import ProfileBio from '#app/Profile/ProfileBio';
import ProfileMenu from '#app/Profile/ProfileMenu';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { ProfileScreenData } from './types';

function ProfileWide({
  account,
  settings,
  actions,
  footer,
}: ProfileScreenData) {
  const { colors } = useTheme();

  return (
    <View style={styles.widePage}>
      <View style={styles.contentInnerWide}>
        <ApiStatusGroup
          style={styles.wideShell}
          onRetry={account.onRetry}
          messageStyle={styles.groupMessage}
        >
          <View style={styles.leftColumn}>
            <ApiStatusView
              status={account.user ? APIStatus.success : account.status}
              placeholderItemStyle={{ minHeight: 220, borderRadius: 18 }}
              placeholderContainerStyle={{ paddingHorizontal: 16 }}
            >
              {account.user ? (
                <ProfileHeader
                  currentUser={account.user}
                  onEditAvatar={actions.onEditAvatar}
                  alignLeft
                />
              ) : null}
            </ApiStatusView>
            <ApiStatusView
              status={account.user ? APIStatus.success : account.status}
              placeholderItemStyle={{ minHeight: 120, borderRadius: 18 }}
              placeholderContainerStyle={{ paddingHorizontal: 16 }}
            >
              {account.user ? (
                <ProfileBio bio={account.user.bio} onEdit={actions.onEditBio} />
              ) : null}
            </ApiStatusView>
            <ApiStatusView
              status={account.user ? account.statsStatus : account.status}
              onRetry={account.onRetryStats}
              placeholderItemStyle={{ minHeight: 96, borderRadius: 18 }}
              placeholderContainerStyle={{ paddingHorizontal: 16 }}
            >
              {account.stats ? <ProfileStats stats={account.stats} /> : null}
            </ApiStatusView>
            <Text style={[styles.footerWide, { color: colors.text.tertiary }]}>
              {footer}
            </Text>
          </View>
          <View style={styles.rightColumn}>
            <ScrollView
              style={styles.rightScrollView}
              contentContainerStyle={styles.rightScrollContent}
            >
              <ApiStatusView
                status={account.user ? APIStatus.success : account.status}
                placeholderItemStyle={{ minHeight: 260, borderRadius: 18 }}
                placeholderContainerStyle={{ paddingHorizontal: 16 }}
              >
                {account.user ? (
                  <ProfileMenu
                    notificationsEnabled={settings.notificationsEnabled}
                    selectedLanguage={settings.selectedLanguage}
                    currentUserRole={account.user.role}
                    onNotificationsToggle={settings.onNotificationsToggle}
                    onDarkModeToggle={settings.onDarkModeToggle}
                    onLanguageSelect={settings.onLanguageSelect}
                    onVerification={
                      account.showExtendedProfile
                        ? actions.onVerification
                        : actions.onDataProtectionInfo
                    }
                    onChangePassword={actions.onChangePassword}
                    onDeleteAccount={actions.onDeleteAccount}
                    onDataProtectionInfo={actions.onDataProtectionInfo}
                    onSignOut={actions.onSignOut}
                    isWideLayout
                    showFooter={false}
                  />
                ) : null}
              </ApiStatusView>
            </ScrollView>
          </View>
        </ApiStatusGroup>
      </View>
    </View>
  );
}

export default ProfileWide;
