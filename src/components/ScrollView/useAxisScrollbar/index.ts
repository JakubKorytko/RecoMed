import { useEffect, useState } from 'react';
import { Gesture } from 'react-native-gesture-handler';
import { PanResponder } from 'react-native';
import {
  useAnimatedReaction,
  useAnimatedStyle,
  useScrollOffset,
  useSharedValue,
} from 'react-native-reanimated';
import { scheduleOnUI, scheduleOnRN } from 'react-native-worklets';
import {
  computeScrollbarThumb,
  scrollFromTrackPositionWorklet,
  setDraggingWorklet,
} from './helpers';
import type { UseAxisScrollbarOptions } from './types';
import type { AppScrollViewProps } from '@components/ScrollView/types';

function useAxisScrollbar<TRef extends object>({
  animatedRef,
  axis,
  inverted = false,
  scrollBarTrackInset,
  onLayout,
  onContentSizeChange,
}: UseAxisScrollbarOptions<TRef>) {
  const scrollOffset = useScrollOffset(animatedRef);
  const viewportSize = useSharedValue(0);
  const contentSize = useSharedValue(0);
  const isInverted = useSharedValue(inverted ? 1 : 0);
  const isDragging = useSharedValue(false);
  const dragThumbOffset = useSharedValue(0);
  const trackInsetStart = useSharedValue(0);
  const trackInsetEnd = useSharedValue(0);

  useEffect(() => {
    isInverted.value = inverted ? 1 : 0;
  }, [inverted, isInverted]);

  useEffect(() => {
    if (axis === 'vertical') {
      trackInsetStart.value = scrollBarTrackInset?.top ?? 0;
      trackInsetEnd.value = scrollBarTrackInset?.bottom ?? 0;
      return;
    }

    trackInsetStart.value = scrollBarTrackInset?.left ?? 0;
    trackInsetEnd.value = scrollBarTrackInset?.right ?? 0;
  }, [axis, scrollBarTrackInset, trackInsetEnd, trackInsetStart]);

  const [isScrollbarVisible, setIsScrollbarVisible] = useState(false);

  const setScrollbarVisible = (visible: boolean) => {
    setIsScrollbarVisible(visible);
  };

  useAnimatedReaction(
    () => contentSize.value > viewportSize.value + 1,
    (visible, previous) => {
      if (visible !== previous) {
        scheduleOnRN(setScrollbarVisible, visible);
      }
    },
    [setScrollbarVisible],
  );

  const handleLayout: NonNullable<AppScrollViewProps['onLayout']> = (event) => {
    viewportSize.value =
      axis === 'vertical'
        ? event.nativeEvent.layout.height
        : event.nativeEvent.layout.width;
    onLayout?.(event);
  };

  const handleContentSizeChange: NonNullable<
    AppScrollViewProps['onContentSizeChange']
  > = (width, height) => {
    contentSize.value = axis === 'vertical' ? height : width;
    onContentSizeChange?.(width, height);
  };

  const trackPanGesture = Gesture.Pan()
    .onBegin((event) => {
      'worklet';
      isDragging.value = true;
      const trackPosition = axis === 'vertical' ? event.y : event.x;
      scrollFromTrackPositionWorklet({
        trackPosition,
        animatedRef,
        axis,
        contentSize,
        scrollOffset,
        viewportSize,
        isInverted,
        dragThumbOffset,
        trackInsetStart,
        trackInsetEnd,
      });
    })
    .onUpdate((event) => {
      'worklet';
      const trackPosition = axis === 'vertical' ? event.y : event.x;
      scrollFromTrackPositionWorklet({
        trackPosition,
        animatedRef,
        axis,
        contentSize,
        scrollOffset,
        viewportSize,
        isInverted,
        dragThumbOffset,
        trackInsetStart,
        trackInsetEnd,
      });
    })
    .onFinalize(() => {
      'worklet';
      isDragging.value = false;
    });

  const scrollFromTrackPositionUI = (trackPosition: number) => {
    scrollFromTrackPositionWorklet({
      trackPosition,
      animatedRef,
      axis,
      contentSize,
      scrollOffset,
      viewportSize,
      isInverted,
      dragThumbOffset,
      trackInsetStart,
      trackInsetEnd,
    });
  };

  const trackPanResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => isScrollbarVisible,
    onMoveShouldSetPanResponder: () => isScrollbarVisible,
    onPanResponderGrant: (event) => {
      scheduleOnUI(setDraggingWorklet, isDragging, true);
      const trackPosition =
        axis === 'vertical'
          ? event.nativeEvent.locationY
          : event.nativeEvent.locationX;
      scheduleOnUI(scrollFromTrackPositionUI, trackPosition);
    },
    onPanResponderMove: (event) => {
      const trackPosition =
        axis === 'vertical'
          ? event.nativeEvent.locationY
          : event.nativeEvent.locationX;
      scheduleOnUI(scrollFromTrackPositionUI, trackPosition);
    },
    onPanResponderRelease: () => {
      scheduleOnUI(setDraggingWorklet, isDragging, false);
    },
    onPanResponderTerminate: () => {
      scheduleOnUI(setDraggingWorklet, isDragging, false);
    },
  });

  const thumbAnimatedStyle = useAnimatedStyle(() => {
    if (isDragging.value) {
      const { thumbSize, visible } = computeScrollbarThumb({
        content: contentSize.value,
        inverted: isInverted.value,
        scrollOffset: scrollOffset.value,
        viewport: viewportSize.value,
        trackInsetStart: trackInsetStart.value,
        trackInsetEnd: trackInsetEnd.value,
      });

      if (!visible) {
        return axis === 'vertical'
          ? { height: 0, top: 0, opacity: 0 }
          : { width: 0, left: 0, opacity: 0 };
      }

      if (axis === 'vertical') {
        return {
          height: thumbSize,
          top: trackInsetStart.value + dragThumbOffset.value,
          opacity: 1,
        };
      }

      return {
        width: thumbSize,
        left: trackInsetStart.value + dragThumbOffset.value,
        opacity: 1,
      };
    }

    const { thumbOffset, thumbSize, visible } = computeScrollbarThumb({
      content: contentSize.value,
      inverted: isInverted.value,
      scrollOffset: scrollOffset.value,
      viewport: viewportSize.value,
      trackInsetStart: trackInsetStart.value,
      trackInsetEnd: trackInsetEnd.value,
    });

    if (!visible) {
      return axis === 'vertical'
        ? { height: 0, top: 0, opacity: 0 }
        : { width: 0, left: 0, opacity: 0 };
    }

    if (axis === 'vertical') {
      return {
        height: thumbSize,
        top: trackInsetStart.value + thumbOffset,
        opacity: 1,
      };
    }

    return {
      width: thumbSize,
      left: trackInsetStart.value + thumbOffset,
      opacity: 1,
    };
  });

  return {
    handleContentSizeChange,
    handleLayout,
    isScrollbarVisible,
    thumbAnimatedStyle,
    trackPanGesture,
    trackPanResponder,
  };
}

export default useAxisScrollbar;
