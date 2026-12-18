import React from 'react';
import ScrollView from '@components/ScrollView';
import ApiStatusView from '@components/ApiStatusView';
import ApiStatusGroup from '@components/ApiStatusGroup';
import { APIStatus } from '@api';
import ProfileHeader from '#app/Profile/ProfileHeader';
import ProfileStats from '#app/Profile/ProfileStats';
import ProfileBio from '#app/Profile/ProfileBio';
import ProfileMenu from '#app/Profile/ProfileMenu';
import Reveal from '@components/Reveal';
import useCascadeOnce from '@src/hooks/useCascadeOnce';
import styles from './styles';
import type { ProfileScreenData } from './types';

function ProfileCompact({ account, settings, actions }: ProfileScreenData) {
  const play = useCascadeOnce('profile');

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
    >
      <ApiStatusGroup
        style={styles.contentInner}
        onRetry={account.onRetry}
        messageStyle={styles.groupMessage}
      >
        <Reveal index={0} play={play}>
          <ApiStatusView
            status={account.user ? APIStatus.success : account.status}
            placeholderItemStyle={{ minHeight: 220, borderRadius: 18 }}
            placeholderContainerStyle={{ paddingHorizontal: 16 }}
          >
            {account.user ? (
              <ProfileHeader
                currentUser={account.user}
                onEditAvatar={actions.onEditAvatar}
              />
            ) : null}
          </ApiStatusView>
        </Reveal>
        <Reveal index={1} play={play}>
          <ApiStatusView
            status={account.user ? account.statsStatus : account.status}
            onRetry={account.onRetryStats}
            placeholderItemStyle={{ minHeight: 96, borderRadius: 18 }}
            placeholderContainerStyle={{ paddingHorizontal: 16 }}
          >
            {account.stats ? <ProfileStats stats={account.stats} /> : null}
          </ApiStatusView>
        </Reveal>
        <Reveal index={2} play={play}>
          <ApiStatusView
            status={account.user ? APIStatus.success : account.status}
            placeholderItemStyle={{ minHeight: 120, borderRadius: 18 }}
            placeholderContainerStyle={{ paddingHorizontal: 16 }}
          >
            {account.user ? (
              <ProfileBio bio={account.user.bio} onEdit={actions.onEditBio} />
            ) : null}
          </ApiStatusView>
        </Reveal>
        <Reveal index={3} play={play}>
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
              />
            ) : null}
          </ApiStatusView>
        </Reveal>
      </ApiStatusGroup>
    </ScrollView>
  );
}

export default ProfileCompact;
