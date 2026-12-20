import React, { useEffect, useRef } from 'react';
import { View } from 'react-native';
import Button from '@components/Button';
import Header from '@components/Header';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { STICKY_FOOTER_SCROLL_CLEARANCE } from '@src/utils/useComposerBottomPadding';
import { useProfileEdit } from '#app/ProfileEdit/Context';
import SaveFooter from '#app/ProfileEdit/SaveFooter';
import KeyboardAvoidingView from '@components/KeyboardAvoidingView';
import FormKeyboardRoot from '@components/KeyboardAvoidingView/FormKeyboardRoot';
import getSaveButtonStyle from '#app/ProfileEdit/saveButtonStyle';
import styles from './styles';
import type { ScrollViewRef } from '@components/ScrollView/types';
import type { ProfileEditLayoutProps } from '#app/ProfileEdit/Layout/types';

function ProfileEditLayout({
  children,
  showBack = true,
  showWideSaveAction = false,
}: ProfileEditLayoutProps) {
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const { labels, ui, actions } = useProfileEdit();
  // eslint-disable-next-line no-restricted-syntax -- imperative scrollTo has no declarative form
  const scrollRef = useRef<ScrollViewRef>(null);
  const hasErrors = Object.values(ui.errors).some(Boolean);

  // Field errors sit above the save button, so bring them into view.
  useEffect(() => {
    if (hasErrors) scrollRef.current?.scrollTo({ y: 0, animated: true });
  }, [hasErrors]);

  return (
    <FormKeyboardRoot
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={labels.title}
        showBack={showBack}
        onBack={actions.handleBack}
      />

      <KeyboardAvoidingView
        ref={scrollRef}
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          isWide ? styles.scrollContentWide : null,
          { paddingBottom: STICKY_FOOTER_SCROLL_CLEARANCE },
        ]}
        bottomOffset={88}
        keyboardShouldPersistTaps="handled"
        scrollBarPadding={16}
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
                variant="outline"
                textStyle={getSaveButtonStyle(colors).textStyle}
                style={{
                  ...styles.saveActionWideButton,
                  ...getSaveButtonStyle(colors).style,
                }}
              />
            </View>
          ) : null}
        </View>
      </KeyboardAvoidingView>

      {isWide && showWideSaveAction ? null : <SaveFooter />}
    </FormKeyboardRoot>
  );
}

export default ProfileEditLayout;
