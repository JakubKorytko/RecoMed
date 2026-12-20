import React from 'react';
import { View } from 'react-native';
import { useAppRouter } from '@navigation';
import Header from '@components/Header';
import PrivacySecurityContent from '#app/PrivacySecurity/Content';
import usePrivacySecuritySettings from '#app/PrivacySecurity/usePrivacySecuritySettings';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';

function PrivacySecurityScreen() {
  const router = useAppRouter();
  const settings = usePrivacySecuritySettings();
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background.primary }}>
      <Header
        title={content('privacyAndSecurity.pageTitle')}
        showBack
        onBack={() => router.back()}
      />
      <PrivacySecurityContent {...settings} />
    </View>
  );
}

export default PrivacySecurityScreen;
