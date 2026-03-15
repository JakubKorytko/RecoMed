import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Header from '@components/Header';
import LoadingSpinner from '@components/LoadingSpinner';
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
  createSelectedLanguageModal,
  createSignOutModal,
} from '#app/Profile/Modals/helpers';
import LanguageSelectionModal from '#app/Profile/Modals/LanguageSelectionModal';
import { useDataBank } from '@src/context/DataBankContext';
import { useAPI } from '@api';
import { useContent } from '@src/context/ContentContext';
import values from '@src/values';
import type { Language } from '@src/content/types';

function ProfileScreen() {
  const router = useRouter();
  const { isDarkMode, toggleDarkMode, colors } = useTheme();
  const { changeLanguage, content, language } = useContent();

  const { currentUser } = useDataBank();
  const { showModal } = useModal();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(language);
  const [languageModalVisible, setLanguageModalVisible] = useState(false);
  const { value: stats } = useAPI('stats$getUserStats', {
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
    showModal(
      createSelectedLanguageModal(values.languages[lang], colors, content),
    );
  };

  const handlePhotoUpload = () => {
    showModal(createHandlePhotoUploadModal(showModal, colors, content));
  };

  const handleSignOut = () => {
    showModal(createSignOutModal(showModal, colors, content));
  };

  const handleEditBio = () => {
    router.push('/edit-profile');
  };

  const handleEditAvatar = () => {
    handlePhotoUpload();
  };

  if (!currentUser || !stats) {
    return (
      <LoadingSpinner fullScreen message={content('profile.loadingProfile')} />
    );
  }

  const handleVerification = () => {
    const { verificationStatus } = currentUser;

    if (!verificationStatus) {
      return;
    }

    showModal(
      createHandleVerificationModal({
        showModal,
        colors,
        content,
        verificationStatus,
      }),
    );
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
        <ProfileHeader
          currentUser={currentUser}
          onEditAvatar={handleEditAvatar}
        />

        <ProfileStats stats={stats} />

        <ProfileBio bio={currentUser.bio} onEdit={handleEditBio} />

        <ProfileMenu
          router={router}
          colors={colors}
          isDarkMode={isDarkMode}
          notificationsEnabled={notificationsEnabled}
          selectedLanguage={selectedLanguage}
          onNotificationsToggle={handleNotificationsToggle}
          onDarkModeToggle={handleDarkModeToggle}
          onLanguageSelect={handleLanguageSelect}
          onVerification={handleVerification}
          onSignOut={handleSignOut}
        />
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
