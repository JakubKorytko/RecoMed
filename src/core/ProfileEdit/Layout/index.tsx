import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import Button from '@components/Button';
import Header from '@components/Header';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useProfileEdit } from '#app/ProfileEdit/Context';
import SaveFooter from '#app/ProfileEdit/SaveFooter';
import styles from './styles';
import type { ProfileEditLayoutProps } from '#app/ProfileEdit/Layout/types';

function ProfileEditLayout({
  children,
  showBack = true,
  showWideSaveAction = false,
}: ProfileEditLayoutProps) {
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const { labels, ui, actions, insetsBottom } = useProfileEdit();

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
          isWide ? styles.scrollContentWide : null,
          { paddingBottom: insetsBottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.content, isWide ? styles.contentWide : null]}>
          {children}
          {isWide && showWideSaveAction ? (
            <View style={styles.saveActionRowWide}>
              <Button
                title={ui.saving ? labels.saving : labels.save}
                onPress={() => {
                  void actions.handleSave();
                }}
                loading={ui.saving}
                size="lg"
                style={styles.saveActionWideButton}
              />
            </View>
          ) : null}
        </View>
      </ScrollView>

      {isWide && showWideSaveAction ? null : <SaveFooter />}
    </KeyboardAvoidingView>
  );
}

export default ProfileEditLayout;
