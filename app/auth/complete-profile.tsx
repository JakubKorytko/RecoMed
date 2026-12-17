import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import fonts from '@src/theme/fonts';
import { useAppRouter } from '@navigation';
import { callAPI } from '@api';
import Storage from '@src/Storage';
import Button from '@components/Button';
import { useTheme } from '@src/context/ThemeContext';
import { useDataBank } from '@src/context/DataBankContext';
import { useContent } from '@src/context/ContentContext';
import AboutSection from '#app/ProfileEdit/AboutSection';
import BasicInfoSection from '#app/ProfileEdit/BasicInfoSection';
import ProfileEditLayout from '#app/ProfileEdit/Layout';
import ProfessionalInfoSection from '#app/ProfileEdit/ProfessionalInfoSection';
import ProfilePhoto from '#app/ProfileEdit/ProfilePhoto';
import VerificationBanner from '#app/ProfileEdit/VerificationBanner';
import { ProfileEditProvider } from '#app/ProfileEdit/Context';
import { shouldShowVerificationSection } from '@src/utils/featureFlags';

function CompleteProfileScreen() {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { refreshCurrentUser } = useDataBank();
  const showExtendedProfile = shouldShowVerificationSection();

  const handleSignOut = () => {
    void (async () => {
      await callAPI('user$logout', { params: undefined, body: undefined });
      await Storage.removeItem(Storage.keys.authToken);
      await refreshCurrentUser();
      router.replace('/auth/login');
    })();
  };

  return (
    <ProfileEditProvider>
      <ProfileEditLayout showBack={false} showWideSaveAction>
        <View
          style={[
            styles.notice,
            {
              backgroundColor: colors.background.secondary,
              borderColor: colors.border.default,
            },
          ]}
        >
          <Text style={[styles.noticeTitle, { color: colors.text.primary }]}>
            {content('profile.completionGate.title')}
          </Text>
          <Text style={[styles.noticeText, { color: colors.text.secondary }]}>
            {content('profile.completionGate.description')}
          </Text>
          <Button
            title={content('profile.completionGate.signOut')}
            onPress={handleSignOut}
            variant="outline"
            size="sm"
            style={styles.signOutButton}
          />
        </View>
        <ProfilePhoto />
        <BasicInfoSection />
        <ProfessionalInfoSection />
        <AboutSection />
        {showExtendedProfile ? <VerificationBanner /> : null}
      </ProfileEditLayout>
    </ProfileEditProvider>
  );
}

const styles = StyleSheet.create({
  notice: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    gap: 8,
  },
  noticeTitle: {
    fontSize: 18,
    fontFamily: fonts.semibold,
  },
  noticeText: {
    fontSize: 14,
    lineHeight: 20,
  },
  signOutButton: {
    alignSelf: 'flex-start',
    marginTop: 4,
  },
});

export default CompleteProfileScreen;
