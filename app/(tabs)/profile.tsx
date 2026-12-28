import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useAppRouter } from '@navigation';
import Header from '@components/Header';
import { useTheme } from '@src/context/ThemeContext';
import Colors from '@src/theme/colors';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useDataBank } from '@src/context/DataBankContext';
import { useAPI, useRevalidateOnFocus, callAPI } from '@api';
import { useContent } from '@src/context/ContentContext';
import ProfileWide from '#app/Profile/Wide';
import ProfileCompact from '#app/Profile/Compact';
import LanguageSelectionModal from '#app/Profile/Modals/LanguageSelectionModal';
import ThemeSelectionModal from '#app/Profile/Modals/ThemeSelectionModal';
import type { Language } from '@src/content/types';
import type { ProfileScreenData } from '#app/Profile/types';

const PROFILE_ROUTES = ['/profile', '/(tabs)/profile'] as const;

function ProfileScreen() {
  const router = useAppRouter();
  const { isWide } = useResponsiveLayout();
  const { colors } = useTheme();
  const { changeLanguage, content, language } = useContent();
  const { currentUser, currentUserStatus, refreshCurrentUser } = useDataBank();
  const {
    value: profileUser,
    status: profileUserStatus,
    revalidate: revalidateProfileUser,
  } = useAPI('user$getUserById', {
    userId: currentUser?.id.toString(),
    weak: true,
  });
  useRevalidateOnFocus(PROFILE_ROUTES, revalidateProfileUser);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(language);
  const [languageModalVisible, setLanguageModalVisible] = useState(false);
  const [themeModalVisible, setThemeModalVisible] = useState(false);
  const {
    value: stats,
    status: statsStatus,
    revalidate: revalidateStats,
  } = useAPI('stats$getUserStats', {
    weak: true,
    userId: currentUser?.id.toString(),
  });

  const handleThemeSelect = () => {
    setThemeModalVisible(true);
  };

  const handleLanguageSelect = () => {
    setLanguageModalVisible(true);
  };

  const selectLanguage = (lang: Language) => {
    setSelectedLanguage(lang);
    changeLanguage(lang);
    setLanguageModalVisible(false);
  };

  const handleSignOut = () => {
    void (async () => {
      await callAPI('user$logout', { params: undefined, body: undefined });
      await refreshCurrentUser();
      if (router.canDismiss()) router.dismissAll();
      router.replace('/auth/login');
    })();
  };

  const handleEditBio = () => {
    router.push('/settings/edit-profile');
  };

  const handleEditAvatar = () => {
    router.push('/settings/edit-profile');
  };

  const safeUser = profileUser ?? null;
  // With a cached session the profile request is the one that can fail.
  const userStatus = currentUser ? profileUserStatus : currentUserStatus;

  const profileData: ProfileScreenData = {
    account: {
      user: safeUser,
      status: userStatus,
      stats: stats ?? null,
      statsStatus,
      onRetry: () => {
        void refreshCurrentUser();
        void revalidateProfileUser();
        void revalidateStats();
      },
      onRetryStats: () => {
        void revalidateStats();
      },
    },
    settings: {
      selectedLanguage,
      onThemeSelect: handleThemeSelect,
      onLanguageSelect: handleLanguageSelect,
    },
    actions: {
      onEditAvatar: handleEditAvatar,
      onEditBio: handleEditBio,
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

      <ThemeSelectionModal
        visible={themeModalVisible}
        onClose={() => setThemeModalVisible(false)}
      />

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
