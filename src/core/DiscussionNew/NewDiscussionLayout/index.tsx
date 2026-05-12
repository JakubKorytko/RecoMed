import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import Header from '@components/Header';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import styles from './styles';
import type { NewDiscussionLayoutProps } from './types';

function NewDiscussionLayout({
  title,
  onBack,
  bottomInset,
  children,
  footer,
}: NewDiscussionLayoutProps) {
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Header title={title} showBack onBack={onBack} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          isWide ? styles.scrollContentWide : null,
          { paddingBottom: bottomInset + 100 },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.content, isWide ? styles.contentWide : null]}>
          {children}
          {isWide ? footer : null}
        </View>
      </ScrollView>

      {isWide ? null : <View>{footer}</View>}
    </KeyboardAvoidingView>
  );
}

export default NewDiscussionLayout;
