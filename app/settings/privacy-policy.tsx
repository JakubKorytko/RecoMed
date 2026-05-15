import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useAppRouter } from '@navigation';
import Header from '@components/Header';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import Colors from '@src/theme/colors';
import PrivacyPolicyCompact from '#app/PrivacyPolicy/Compact';
import PrivacyPolicyWide from '#app/PrivacyPolicy/Wide';

function PrivacyPolicyScreen() {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('privacyAndPolicy.title')}
        showBack
        onBack={() => router.back()}
      />
      {isWide ? <PrivacyPolicyWide /> : <PrivacyPolicyCompact />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
});

export default PrivacyPolicyScreen;
