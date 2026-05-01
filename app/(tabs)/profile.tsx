import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Header from '@components/Header';
import ApiStatusView from '@components/ApiStatusView';
import ProfileHeader from '#app/Profile/ProfileHeader';
import ProfileStats from '#app/Profile/ProfileStats';
import ProfileBio from '#app/Profile/ProfileBio';
import ProfileMenu from '#app/Profile/ProfileMenu';
import { useTheme } from '@src/context/ThemeContext';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import { useModal } from '@src/context/ModalContext';
import {
  createDarkModeModal,
  createHandlePhotoUploadModal,
  createHandleVerificationModal,
  createNotificationModal,
  createSignOutModal,
} from '#app/Profile/Modals/helpers';
import LanguageSelectionModal from '#app/Profile/Modals/LanguageSelectionModal';
import { shouldShowVerificationSection } from '@src/utils/featureFlags';
import { useDataBank } from '@src/context/DataBankContext';
import { APIStatus, useAPI, callAPI } from '@api';
import { getContent } from '@src/content';
import Storage from '@src/Storage';
import { useContent } from '@src/context/ContentContext';
import values from '@src/values';
import type { Language } from '@src/content/types';

function ProfileScreen() {
  const router = useRouter();
  const { isDarkMode, toggleDarkMode, colors } = useTheme();
  const { changeLanguage, content, language } = useContent();

  const { currentUser, currentUserStatus, refreshCurrentUser } = useDataBank();
  const { showModal } = useModal();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(language);
  const [languageModalVisible, setLanguageModalVisible] = useState(false);
  const showExtendedProfile = shouldShowVerificationSection();
  const { value: stats, status: statsStatus } = useAPI('stats$getUserStats', {
    weak: true,
    userId: currentUser?.id?.toString(),
  });

  const handleNotificationsToggle = (value: boolean) => {
    setNotificationsEnabled(value);
    showModal(createNotificationModal(value, colors, content));
  };

  const handleDarkModeToggle = () => {
    toggleDarkMode();
    showModal(createDarkModeModal(isDarkMode, colors, content));
  };

  const handleLanguageSelect = () => {
    setLanguageModalVisible(true);
  };

  const selectLanguage = (lang: Language) => {
    setSelectedLanguage(lang);
    changeLanguage(lang);
    setLanguageModalVisible(false);
    showModal({
      title: getContent(lang, 'profile.modals.languageUpdated'),
      message: getContent(
        lang,
        'profile.modals.languageUpdatedMessage',
        values.languages[lang],
      ),
      icon: 'language',
      iconColor: colors.success,
      buttons: [{ text: getContent(lang, 'common.ok'), primary: true }],
    });
  };

  const handlePhotoUpload = () => {
    showModal(createHandlePhotoUploadModal(showModal, colors, content));
  };

  const handleSignOut = () => {
    showModal(
      createSignOutModal({
        showModal,
        colors,
        content,
        onConfirmSignOut: () => {
          void (async () => {
            await callAPI('user$logout', {
              params: undefined,
              body: undefined,
            });
            await Storage.removeItem(Storage.keys.authToken);
            await refreshCurrentUser();
            router.replace('/login' as never);
          })();
        },
      }),
    );
  };

  const handleEditBio = () => {
    router.push('/edit-profile');
  };

  const handleEditAvatar = () => {
    handlePhotoUpload();
  };

  const safeUser = currentUser;
  const userStatus = currentUserStatus;

  const handleVerification = () => {
    if (!safeUser?.verificationStatus) {
      return;
    }

    showModal(
      createHandleVerificationModal({
        showModal,
        colors,
        content,
        verificationStatus: safeUser.verificationStatus,
      }),
    );
  };

  const handleChangePassword = () => {
    showModal({
      title: content('privacyAndSecurity.changePassword'),
      message: content('privacyAndSecurity.changePasswordMessage'),
      icon: 'key-outline',
      buttons: [
        { text: content('privacyAndSecurity.cancel'), style: 'cancel' },
        {
          text: content('privacyAndSecurity.sendLink'),
          primary: true,
          onPress: () =>
            showModal({
              title: content('privacyAndSecurity.emailSent'),
              message: content('privacyAndSecurity.emailSentMessage'),
              icon: 'mail-outline',
              iconColor: colors.success,
              buttons: [
                { text: content('privacyAndSecurity.ok'), primary: true },
              ],
            }),
        },
      ],
    });
  };

  const handleDeleteAccount = () => {
    showModal({
      title: content('privacyAndSecurity.deleteAccountTitle'),
      message: content('privacyAndSecurity.deleteAccountConfirmationMessage'),
      icon: 'warning',
      iconColor: colors.error,
      buttons: [
        { text: content('privacyAndSecurity.cancel'), style: 'cancel' },
        {
          text: content('privacyAndSecurity.deleteAccount'),
          style: 'destructive',
          onPress: () =>
            showModal({
              title: content(
                'privacyAndSecurity.deleteAccountConfirmationTitle',
              ),
              message: content(
                'privacyAndSecurity.deleteAccountConfirmationContact',
              ),
              icon: 'mail-outline',
              buttons: [
                { text: content('privacyAndSecurity.ok'), primary: true },
              ],
            }),
        },
      ],
    });
  };

  const handleDataProtectionInfo = () => {
    showModal({
      title: content('privacyAndSecurity.yourDataIsProtected'),
      message: content('privacyAndSecurity.yourDataIsProtectedMessage'),
      icon: 'shield-checkmark',
      iconColor: colors.success,
      buttons: [{ text: content('privacyAndSecurity.ok'), primary: true }],
    });
  };

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('profile.title')}
        rightAction={{
          icon: 'notifications-outline',
          onPress: () => router.push('/notifications'),
        }}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <ApiStatusView
          status={safeUser ? APIStatus.success : userStatus}
          placeholderItemStyle={{ minHeight: 220, borderRadius: 18 }}
          placeholderContainerStyle={{ paddingHorizontal: Sizes.spacing.lg }}
        >
          {safeUser ? (
            <ProfileHeader
              currentUser={safeUser}
              onEditAvatar={handleEditAvatar}
            />
          ) : null}
        </ApiStatusView>

        <ApiStatusView
          status={safeUser ? statsStatus : userStatus}
          placeholderItemStyle={{ minHeight: 96, borderRadius: 18 }}
          placeholderContainerStyle={{ paddingHorizontal: Sizes.spacing.lg }}
        >
          {stats ? <ProfileStats stats={stats} /> : null}
        </ApiStatusView>

        <ApiStatusView
          status={safeUser ? APIStatus.success : userStatus}
          placeholderItemStyle={{ minHeight: 120, borderRadius: 18 }}
          placeholderContainerStyle={{ paddingHorizontal: Sizes.spacing.lg }}
        >
          {safeUser ? (
            <ProfileBio bio={safeUser.bio} onEdit={handleEditBio} />
          ) : null}
        </ApiStatusView>

        <ApiStatusView
          status={safeUser ? APIStatus.success : userStatus}
          placeholderItemStyle={{ minHeight: 260, borderRadius: 18 }}
          placeholderContainerStyle={{ paddingHorizontal: Sizes.spacing.lg }}
        >
          {safeUser ? (
            <ProfileMenu
              router={router}
              colors={colors}
              isDarkMode={isDarkMode}
              notificationsEnabled={notificationsEnabled}
              selectedLanguage={selectedLanguage}
              currentUserRole={safeUser.role}
              onNotificationsToggle={handleNotificationsToggle}
              onDarkModeToggle={handleDarkModeToggle}
              onLanguageSelect={handleLanguageSelect}
              onVerification={
                showExtendedProfile
                  ? handleVerification
                  : handleDataProtectionInfo
              }
              onChangePassword={handleChangePassword}
              onDeleteAccount={handleDeleteAccount}
              onDataProtectionInfo={handleDataProtectionInfo}
              onSignOut={handleSignOut}
            />
          ) : null}
        </ApiStatusView>
      </ScrollView>

      {/* Language Selection Modal */}
      <LanguageSelectionModal
        onClose={() => setLanguageModalVisible(false)}
        selectedLanguage={selectedLanguage}
        visible={languageModalVisible}
        onSelect={selectLanguage}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
  },
});

export default ProfileScreen;
