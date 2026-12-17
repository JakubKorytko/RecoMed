import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useAppRouter } from '@navigation';
import Header from '@components/Header';
import { useTheme } from '@src/context/ThemeContext';
import Colors from '@src/theme/colors';
import { useModal } from '@src/context/ModalContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { shouldShowVerificationSection } from '@src/utils/featureFlags';
import { useDataBank } from '@src/context/DataBankContext';
import { useAPI, callAPI, APIStatus } from '@api';
import { getContent } from '@src/content';
import { useContent } from '@src/context/ContentContext';
import values from '@src/values';
import ProfileWide from '#app/Profile/Wide';
import ProfileCompact from '#app/Profile/Compact';
import LanguageSelectionModal from '#app/Profile/Modals/LanguageSelectionModal';
import {
  createDarkModeModal,
  createHandlePhotoUploadModal,
  createHandleVerificationModal,
  createNotificationModal,
  createSignOutModal,
} from '#app/Profile/Modals/helpers';
import type { Language } from '@src/content/types';
import type { ProfileScreenData } from '#app/Profile/types';

function ProfileScreen() {
  const router = useAppRouter();
  const { isWide } = useResponsiveLayout();
  const { isDarkMode, toggleDarkMode, colors } = useTheme();
  const { changeLanguage, content, language } = useContent();
  const { currentUser, currentUserStatus, refreshCurrentUser } = useDataBank();
  const { value: profileUser, status: profileUserStatus } = useAPI(
    'user$getUserById',
    {
      userId: currentUser?.id.toString(),
      weak: true,
    },
  );
  const { showModal } = useModal();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(language);
  const [languageModalVisible, setLanguageModalVisible] = useState(false);
  const showExtendedProfile = shouldShowVerificationSection();
  const {
    value: stats,
    status: statsStatus,
    revalidate: revalidateStats,
  } = useAPI('stats$getUserStats', {
    weak: true,
    userId: currentUser?.id.toString(),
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
            await refreshCurrentUser();
            router.replace('/auth/login');
          })();
        },
      }),
    );
  };

  const handleEditBio = () => {
    router.push('/settings/edit-profile');
  };

  const handleEditAvatar = () => {
    handlePhotoUpload();
  };

  const safeUser = profileUser ?? null;
  const userStatus =
    profileUserStatus === APIStatus.loading ||
    profileUserStatus === APIStatus.idle
      ? profileUserStatus
      : currentUserStatus;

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
    router.push('/settings/account-security');
  };

  const handleDeleteAccount = () => {
    router.push('/settings/account-security');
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

  const profileData: ProfileScreenData = {
    account: {
      user: safeUser,
      status: userStatus,
      stats: stats ?? null,
      statsStatus,
      onRetry: () => {
        void refreshCurrentUser();
        void revalidateStats();
      },
      onRetryStats: () => {
        void revalidateStats();
      },
      showExtendedProfile,
    },
    settings: {
      notificationsEnabled,
      selectedLanguage,
      isDarkMode,
      onNotificationsToggle: handleNotificationsToggle,
      onDarkModeToggle: handleDarkModeToggle,
      onLanguageSelect: handleLanguageSelect,
    },
    actions: {
      onEditAvatar: handleEditAvatar,
      onEditBio: handleEditBio,
      onVerification: handleVerification,
      onChangePassword: handleChangePassword,
      onDeleteAccount: handleDeleteAccount,
      onDataProtectionInfo: handleDataProtectionInfo,
      onSignOut: handleSignOut,
    },
    footer: content('profile.footer'),
    isWideLayout: isWide,
  };

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header title={content('profile.title')} />
      {isWide ? (
        <ProfileWide {...profileData} />
      ) : (
        <ProfileCompact {...profileData} />
      )}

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
});

export default ProfileScreen;
