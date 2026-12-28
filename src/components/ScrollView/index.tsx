import React from 'react';
import { Platform, ScrollView as RNScrollView } from 'react-native';
import PullToRefresh from '@components/PullToRefresh';
import ScrollViewWithBar from './ScrollViewWithBar';
import type { AppScrollViewProps } from './types';

/** Drop-in ScrollView with optional custom vertical or horizontal scrollbars. */
function ScrollView({
  ref,
  children,
  style,
  contentContainerStyle,
  onScroll,
  onContentSizeChange,
  onLayout,
  scrollEventThrottle = 16,
  showsVerticalScrollIndicator = false,
  showsHorizontalScrollIndicator = false,
  scrollBarFillParent = true,
  horizontal,
  // The first tap on a button would otherwise only close the keyboard.
  keyboardShouldPersistTaps = 'handled',
  ...scrollProps
}: AppScrollViewProps) {
  const useCustomVerticalBar = !horizontal && showsVerticalScrollIndicator;
  const useCustomHorizontalBar = horizontal && showsHorizontalScrollIndicator;

  const webContainStyle =
    Platform.OS === 'web' && !horizontal
      ? { minWidth: 0, overflowX: 'hidden' as const }
      : null;

  if (!useCustomVerticalBar && !useCustomHorizontalBar) {
    return (
      <PullToRefresh refreshControl={scrollProps.refreshControl}>
        <RNScrollView
          ref={ref}
          {...scrollProps}
          keyboardShouldPersistTaps={keyboardShouldPersistTaps}
          horizontal={horizontal}
          style={[style, webContainStyle]}
          contentContainerStyle={[contentContainerStyle, webContainStyle]}
          onScroll={onScroll}
          onContentSizeChange={onContentSizeChange}
          onLayout={onLayout}
          scrollEventThrottle={scrollEventThrottle}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
        >
          {children}
        </RNScrollView>
      </PullToRefresh>
    );
  }

  return (
    <PullToRefresh refreshControl={scrollProps.refreshControl}>
      <ScrollViewWithBar
        ref={ref}
        axis={useCustomHorizontalBar ? 'horizontal' : 'vertical'}
        style={style}
        contentContainerStyle={contentContainerStyle}
        onScroll={onScroll}
        onContentSizeChange={onContentSizeChange}
        onLayout={onLayout}
        scrollEventThrottle={scrollEventThrottle}
        scrollBarFillParent={scrollBarFillParent}
        horizontal={horizontal}
        {...scrollProps}
        keyboardShouldPersistTaps={keyboardShouldPersistTaps}
      >
        {children}
      </ScrollViewWithBar>
    </PullToRefresh>
  );
}

export default ScrollView;
