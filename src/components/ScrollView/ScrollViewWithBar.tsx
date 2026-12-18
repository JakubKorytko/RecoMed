import Animated, { useAnimatedRef } from 'react-native-reanimated';
import { useImperativeHandle, useLayoutEffect } from 'react';
import { Platform, ScrollView as RNScrollView, View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import { SCROLLBAR_EDGE_INSET, styles } from '@components/ScrollView/styles';
import useAxisScrollbar from '@components/ScrollView/useAxisScrollbar';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import type React from 'react';
import type { ScrollAxis } from '@components/ScrollView/useAxisScrollbar/types';
import type { AppScrollViewProps } from '@components/ScrollView/types';

type ScrollViewWithBarProps = AppScrollViewProps & {
  axis: ScrollAxis;
};

const AnimatedScrollView = Animated.createAnimatedComponent(RNScrollView);

type AnimatedScrollViewRef = React.ComponentRef<typeof AnimatedScrollView>;

function ScrollViewWithBar({
  ref,
  axis,
  children,
  style,
  contentContainerStyle,
  onScroll,
  onContentSizeChange,
  onLayout,
  scrollEventThrottle = 16,
  scrollBarPadding = 0,
  scrollBarTrackInset,
  scrollBarFillParent = true,
  horizontal,
  inverted = false,
  ...scrollProps
}: ScrollViewWithBarProps) {
  const { colors } = useTheme();
  const isHorizontal = axis === 'horizontal';
  const animatedRef = useAnimatedRef<AnimatedScrollViewRef>();
  const {
    handleContentSizeChange,
    handleLayout,
    isScrollbarVisible,
    thumbAnimatedStyle,
    trackPanGesture,
    trackPanResponder,
  } = useAxisScrollbar<AnimatedScrollViewRef>({
    animatedRef,
    axis,
    inverted,
    scrollBarTrackInset,
    onLayout,
    onContentSizeChange,
  });

  const trackInsetStyle = isHorizontal
    ? {
        left: SCROLLBAR_EDGE_INSET + (scrollBarTrackInset?.left ?? 0),
        right: SCROLLBAR_EDGE_INSET + (scrollBarTrackInset?.right ?? 0),
      }
    : {
        top: SCROLLBAR_EDGE_INSET + (scrollBarTrackInset?.top ?? 0),
        bottom: SCROLLBAR_EDGE_INSET + (scrollBarTrackInset?.bottom ?? 0),
      };

  useImperativeHandle(
    ref !== null && typeof ref !== 'function' ? ref : null,
    () => animatedRef.current!,
  );

  useLayoutEffect(() => {
    if (typeof ref !== 'function') {
      return undefined;
    }

    ref(animatedRef.current);
    return () => {
      ref(null);
    };
  }, [animatedRef, ref]);

  let scrollContentPadding:
    | { paddingBottom: number }
    | { paddingRight: number }
    | null = null;

  if (isScrollbarVisible && scrollBarPadding > 0) {
    scrollContentPadding = isHorizontal
      ? { paddingBottom: scrollBarPadding }
      : { paddingRight: scrollBarPadding };
  }

  return (
    <View style={scrollBarFillParent ? styles.root : styles.rootInset}>
      <AnimatedScrollView
        {...({
          ...scrollProps,
          horizontal,
          inverted,
          ref: animatedRef,
          style: [scrollBarFillParent ? styles.scrollView : null, style],
          contentContainerStyle: [scrollContentPadding, contentContainerStyle],
          showsVerticalScrollIndicator: false,
          showsHorizontalScrollIndicator: false,
          scrollEventThrottle,
          onLayout: handleLayout,
          onContentSizeChange: handleContentSizeChange,
          onScroll,
        } as React.ComponentProps<typeof AnimatedScrollView>)}
      >
        {children}
      </AnimatedScrollView>

      <View
        style={[
          isHorizontal ? styles.scrollbarHorizontal : styles.scrollbarVertical,
          trackInsetStyle,
          {
            backgroundColor: withAlpha(colors.border.default, 'intense'),
            opacity: isScrollbarVisible ? 1 : 0,
          },
        ]}
        pointerEvents="box-none"
      >
        {Platform.OS === 'web' ? (
          <GestureDetector gesture={trackPanGesture}>
            <View style={styles.trackHit} />
          </GestureDetector>
        ) : (
          <View style={styles.trackHit} {...trackPanResponder.panHandlers} />
        )}
        <Animated.View
          pointerEvents="none"
          style={[
            isHorizontal ? styles.thumbHorizontal : styles.thumbVertical,
            thumbAnimatedStyle,
            { backgroundColor: colors.text.tertiary },
          ]}
        />
      </View>
    </View>
  );
}

export default ScrollViewWithBar;
