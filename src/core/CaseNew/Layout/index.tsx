import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Header from '@components/Header';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useCaseNew } from '#app/CaseNew/Context';
import SubmitFooter from '#app/CaseNew/SubmitFooter';
import styles from './styles';
import type { CaseNewLayoutProps } from '#app/CaseNew/Layout/types';

function CaseNewLayout({ children }: CaseNewLayoutProps) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const { labels, actions } = useCaseNew();

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Header title={labels.screenTitle} showBack onBack={actions.handleBack} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          isWide ? styles.scrollContentWide : null,
          { paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.content, isWide ? styles.contentWide : null]}>
          {children}
          {isWide ? <SubmitFooter /> : null}
        </View>
      </ScrollView>

      {!isWide ? <SubmitFooter /> : null}
    </KeyboardAvoidingView>
  );
}

export default CaseNewLayout;
