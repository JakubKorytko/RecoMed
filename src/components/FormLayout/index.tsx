import React, { useState } from 'react';
import { View } from 'react-native';
import Header from '@components/Header';
import KeyboardAvoidingView from '@components/KeyboardAvoidingView';
import FormKeyboardRoot from '@components/KeyboardAvoidingView/FormKeyboardRoot';
import { STICKY_FOOTER_SCROLL_CLEARANCE } from '@src/utils/useComposerBottomPadding';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import useFormContentWidth from '@src/hooks/useFormContentWidth';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import layoutStyles from '#app/shared/layoutStyles';
import { FormScrollContext } from './FormScrollContext';
import SubmitBar from './SubmitBar';
import columnStyles from './columnStyles';
import type { ScrollViewRef } from '@components/ScrollView/types';
import type { ContentFrame, FormLayoutProps } from './types';

// Two-column form on wide layouts, single column otherwise, with a sticky submit bar.
function FormLayout({
  title,
  maxWidth,
  onBack,
  primary,
  secondary,
  submitLabel,
  submitting,
  onSubmit,
}: FormLayoutProps) {
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const { windowWidth, contentWidth } = useFormContentWidth();
  const [scrollView, setScrollView] = useState<ScrollViewRef | null>(null);
  const [contentNode, setContentNode] = useState<View | null>(null);
  const [contentFrame, setContentFrame] = useState<ContentFrame | null>(null);

  const scrollValue = {
    scrollView,
    contentNode,
    contentTop: isWide ? Sizes.spacing.xl : Sizes.spacing.lg,
  };

  return (
    <FormKeyboardRoot
      style={[
        layoutStyles.container,
        { backgroundColor: colors.background.primary },
      ]}
    >
      <Header title={title} showBack onBack={onBack} />

      <KeyboardAvoidingView
        ref={setScrollView}
        style={layoutStyles.scrollView}
        contentContainerStyle={[
          layoutStyles.scrollContent,
          isWide
            ? layoutStyles.scrollContentWide
            : { width: windowWidth, maxWidth: windowWidth },
          { paddingBottom: STICKY_FOOTER_SCROLL_CLEARANCE },
        ]}
        bottomOffset={88}
        keyboardShouldPersistTaps="handled"
        scrollBarPadding={16}
      >
        <FormScrollContext.Provider value={scrollValue}>
          <View
            ref={setContentNode}
            onLayout={({ nativeEvent: { layout } }) =>
              setContentFrame({ x: layout.x, width: layout.width })
            }
            style={[
              layoutStyles.content,
              isWide
                ? [columnStyles.contentWide, maxWidth ? { maxWidth } : null]
                : { width: contentWidth, maxWidth: contentWidth },
            ]}
          >
            {isWide ? (
              <View style={columnStyles.columns}>
                <View style={columnStyles.column}>{primary}</View>
                <View style={columnStyles.column}>{secondary}</View>
              </View>
            ) : (
              <>
                {primary}
                {secondary}
              </>
            )}
          </View>
        </FormScrollContext.Provider>
      </KeyboardAvoidingView>

      <SubmitBar
        label={submitLabel}
        loading={submitting}
        onPress={onSubmit}
        contentFrame={contentFrame}
      />
    </FormKeyboardRoot>
  );
}

export default FormLayout;
