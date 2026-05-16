import React from 'react';
import { View } from 'react-native';
import FormKeyboardRoot, {
  FORM_KEYBOARD_BOTTOM_OFFSET,
  KeyboardAwareScrollView,
} from '@components/KeyboardAvoidingView';
import Header from '@components/Header';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { STICKY_FOOTER_SCROLL_CLEARANCE } from '@src/utils/useComposerBottomPadding';
import styles from './styles';
import type { NewDiscussionLayoutProps } from './types';

function NewDiscussionLayout({
  title,
  onBack,
  children,
  footer,
}: NewDiscussionLayoutProps) {
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();

  return (
    <FormKeyboardRoot
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header title={title} showBack onBack={onBack} />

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
          {isWide ? footer : null}
        </View>
      </KeyboardAwareScrollView>

      {isWide ? null : footer}
    </FormKeyboardRoot>
  );
}

export default NewDiscussionLayout;
