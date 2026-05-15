import React from 'react';
import { View } from 'react-native';
import {
  FORM_KEYBOARD_BOTTOM_OFFSET,
  KeyboardAvoidingView,
  KeyboardAwareScrollView,
  keyboardAvoidingBehavior,
} from '@src/utils/keyboardAvoiding';
import Header from '@components/Header';
import { STICKY_FOOTER_SCROLL_CLEARANCE } from '@src/utils/useComposerBottomPadding';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useCaseNew } from '#app/CaseNew/Context';
import SubmitFooter from '#app/CaseNew/SubmitFooter';
import styles from './styles';
import type { CaseNewLayoutProps } from '#app/CaseNew/Layout/types';

function CaseNewLayout({ children }: CaseNewLayoutProps) {
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const { labels, actions } = useCaseNew();

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
      behavior={keyboardAvoidingBehavior}
    >
      <Header title={labels.screenTitle} showBack onBack={actions.handleBack} />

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
          {isWide ? <SubmitFooter /> : null}
        </View>
      </KeyboardAwareScrollView>

      {!isWide ? <SubmitFooter /> : null}
    </KeyboardAvoidingView>
  );
}

export default CaseNewLayout;
