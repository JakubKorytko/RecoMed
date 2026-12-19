import React, { useState } from 'react';
import { View } from 'react-native';
import Header from '@components/Header';
import { STICKY_FOOTER_SCROLL_CLEARANCE } from '@src/utils/useComposerBottomPadding';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import useFormContentWidth from '@src/hooks/useFormContentWidth';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useCaseNew } from '#app/CaseNew/Context';
import SubmitFooter from '#app/CaseNew/SubmitFooter';
import KeyboardAvoidingView from '@components/KeyboardAvoidingView';
import FormKeyboardRoot from '@components/KeyboardAvoidingView/FormKeyboardRoot';
import { FormScrollContext } from './FormScrollContext';
import columnStyles from './columnStyles';
import styles from './styles';
import type { ScrollViewRef } from '@components/ScrollView/types';
import type { CaseNewLayoutProps } from '#app/CaseNew/Layout/types';

function CaseNewLayout({ primary, secondary }: CaseNewLayoutProps) {
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const { windowWidth, contentWidth } = useFormContentWidth();
  const { labels, actions } = useCaseNew();
  const [scrollView, setScrollView] = useState<ScrollViewRef | null>(null);
  const [contentNode, setContentNode] = useState<View | null>(null);
  const [contentFrame, setContentFrame] = useState<{
    x: number;
    width: number;
  } | null>(null);

  const scrollValue = {
    scrollView,
    contentNode,
    contentTop: isWide ? Sizes.spacing.xl : Sizes.spacing.lg,
  };

  return (
    <FormKeyboardRoot
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header title={labels.screenTitle} showBack onBack={actions.handleBack} />

      <KeyboardAvoidingView
        ref={setScrollView}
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
        <FormScrollContext.Provider value={scrollValue}>
          <View
            ref={setContentNode}
            onLayout={({ nativeEvent: { layout } }) =>
              setContentFrame({ x: layout.x, width: layout.width })
            }
            style={[
              styles.content,
              isWide
                ? columnStyles.contentWide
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

      <SubmitFooter contentFrame={contentFrame} />
    </FormKeyboardRoot>
  );
}

export default CaseNewLayout;
