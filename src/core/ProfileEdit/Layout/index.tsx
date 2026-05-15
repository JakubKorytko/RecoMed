import React from 'react';
import { View } from 'react-native';
import {
  FORM_KEYBOARD_BOTTOM_OFFSET,
  KeyboardAvoidingView,
  KeyboardAwareScrollView,
  keyboardAvoidingBehavior,
} from '@src/utils/keyboardAvoiding';
import Button from '@components/Button';
import Header from '@components/Header';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { STICKY_FOOTER_SCROLL_CLEARANCE } from '@src/utils/useComposerBottomPadding';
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
  const { labels, ui, actions } = useProfileEdit();

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
      behavior={keyboardAvoidingBehavior}
    >
      <Header
        title={labels.title}
        showBack={showBack}
        onBack={actions.handleBack}
      />

      <KeyboardAwareScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          isWide ? styles.scrollContentWide : null,
          { paddingBottom: STICKY_FOOTER_SCROLL_CLEARANCE },
        ]}
        bottomOffset={FORM_KEYBOARD_BOTTOM_OFFSET}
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
      </KeyboardAwareScrollView>

      {isWide && showWideSaveAction ? null : <SaveFooter />}
    </KeyboardAvoidingView>
  );
}

export default ProfileEditLayout;
