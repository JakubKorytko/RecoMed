import React from 'react';
import { View } from 'react-native';
import Header from '@components/Header';
import { STICKY_FOOTER_SCROLL_CLEARANCE } from '@src/utils/useComposerBottomPadding';
import { useTheme } from '@src/context/ThemeContext';
import useFormContentWidth from '@src/hooks/useFormContentWidth';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useCaseNew } from '#app/CaseNew/Context';
import SubmitFooter from '#app/CaseNew/SubmitFooter';
import KeyboardAvoidingView from '@components/KeyboardAvoidingView';
import FormKeyboardRoot from '@components/KeyboardAvoidingView/FormKeyboardRoot';
import styles from './styles';
import type { CaseNewLayoutProps } from '#app/CaseNew/Layout/types';

function CaseNewLayout({ children }: CaseNewLayoutProps) {
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const { windowWidth, contentWidth } = useFormContentWidth();
  const { labels, actions } = useCaseNew();

  return (
    <FormKeyboardRoot
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header title={labels.screenTitle} showBack onBack={actions.handleBack} />

      <KeyboardAvoidingView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          isWide
            ? styles.scrollContentWide
            : { width: windowWidth, maxWidth: windowWidth },
          { paddingBottom: STICKY_FOOTER_SCROLL_CLEARANCE },
        ]}
        bottomOffset={88}
        keyboardShouldPersistTaps="handled"
        scrollBarPadding={16}
      >
        <View
          style={[
            styles.content,
            isWide
              ? styles.contentWide
              : { width: contentWidth, maxWidth: contentWidth },
          ]}
        >
          {children}
          {isWide ? <SubmitFooter /> : null}
        </View>
      </KeyboardAvoidingView>

      {!isWide ? <SubmitFooter /> : null}
    </FormKeyboardRoot>
  );
}

export default CaseNewLayout;
