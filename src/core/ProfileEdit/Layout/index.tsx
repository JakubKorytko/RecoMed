import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import Header from '@components/Header';
import { useTheme } from '@src/context/ThemeContext';
import { useProfileEdit } from '#app/ProfileEdit/Context';
import SaveFooter from '#app/ProfileEdit/SaveFooter';
import styles from './styles';

function ProfileEditLayout({
  children,
  showBack = true,
}: {
  children: React.ReactNode;
  showBack?: boolean;
}) {
  const { colors } = useTheme();
  const { labels, actions, insetsBottom } = useProfileEdit();

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Header
        title={labels.title}
        showBack={showBack}
        onBack={actions.handleBack}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insetsBottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>

      <SaveFooter />
    </KeyboardAvoidingView>
  );
}

export default ProfileEditLayout;
