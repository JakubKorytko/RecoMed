import { scrollTo } from 'react-native-reanimated';
import { MIN_THUMB_SIZE } from '@components/ScrollView/styles';
import type { SharedValue } from 'react-native-reanimated';
import type {
  ComputeScrollBarLayoutParams,
  ScrollbarLayout,
  ScrollbarMetrics,
  ScrollbarThumbResult,
  ScrollFromTrackPositionWorkletProps,
} from '@components/ScrollView/useAxisScrollbar/types';

function computeScrollbarLayout({
  viewport,
  content,
  trackInsetStart = 0,
  trackInsetEnd = 0,
}: ComputeScrollBarLayoutParams): ScrollbarLayout {
  'worklet';

  if (content <= viewport + 1) {
    return {
      maxScrollOffset: 0,
      thumbSize: 0,
      thumbTravel: 0,
      visible: false,
    };
  }

  const maxScrollOffset = Math.max(0, content - viewport);
  const trackSize = Math.max(0, viewport - trackInsetStart - trackInsetEnd);
  const thumbSize = Math.max(MIN_THUMB_SIZE, (viewport / content) * trackSize);
  const thumbTravel = Math.max(0, trackSize - thumbSize);

  return { maxScrollOffset, thumbSize, thumbTravel, visible: true };
}

function computeScrollbarThumb({
  content,
  inverted,
  scrollOffset,
  viewport,
  trackInsetStart = 0,
  trackInsetEnd = 0,
}: ScrollbarMetrics): ScrollbarThumbResult {
  'worklet';

  const layout = computeScrollbarLayout({
    viewport,
    content,
    trackInsetStart,
    trackInsetEnd,
  });
  if (!layout.visible) {
    return { thumbOffset: 0, thumbSize: 0, visible: false };
  }

  const scrollProgress =
    layout.maxScrollOffset > 0
      ? (scrollOffset ?? 0) / layout.maxScrollOffset
      : 0;
  const thumbOffset = inverted
    ? (1 - scrollProgress) * layout.thumbTravel
    : scrollProgress * layout.thumbTravel;

  return {
    thumbOffset,
    thumbSize: layout.thumbSize,
    visible: true,
  };
}

function scrollOffsetFromThumbOffset({
  content,
  inverted,
  thumbOffset,
  viewport,
  trackInsetStart = 0,
  trackInsetEnd = 0,
}: ScrollbarMetrics): number {
  'worklet';

  const layout = computeScrollbarLayout({
    viewport,
    content,
    trackInsetStart,
    trackInsetEnd,
  });
  if (!layout.visible || layout.thumbTravel <= 0) {
    return 0;
  }

  const clampedThumbOffset = Math.min(
    Math.max(thumbOffset ?? 0, 0),
    layout.thumbTravel,
  );
  const scrollProgress = inverted
    ? 1 - clampedThumbOffset / layout.thumbTravel
    : clampedThumbOffset / layout.thumbTravel;

  return scrollProgress * layout.maxScrollOffset;
}

function scrollFromTrackPositionWorklet<TRef extends object>({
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
}: ScrollFromTrackPositionWorkletProps<TRef>) {
  'worklet';

  const { thumbSize, visible } = computeScrollbarThumb({
    content: contentSize.value,
    inverted: isInverted.value,
    scrollOffset: scrollOffset.value,
    viewport: viewportSize.value,
    trackInsetStart: trackInsetStart.value,
    trackInsetEnd: trackInsetEnd.value,
  });
  if (!visible) {
    return;
  }

  const trackSize = Math.max(
    0,
    viewportSize.value - trackInsetStart.value - trackInsetEnd.value,
  );
  const thumbTravel = Math.max(0, trackSize - thumbSize);
  const nextThumbOffset = Math.min(
    Math.max(trackPosition - thumbSize / 2, 0),
    thumbTravel,
  );
  dragThumbOffset.value = nextThumbOffset;

  const nextScrollOffset = scrollOffsetFromThumbOffset({
    content: contentSize.value,
    inverted: isInverted.value,
    thumbOffset: nextThumbOffset,
    viewport: viewportSize.value,
    trackInsetStart: trackInsetStart.value,
    trackInsetEnd: trackInsetEnd.value,
  });

  if (axis === 'vertical') {
    scrollTo(animatedRef, 0, nextScrollOffset, false);
  } else {
    scrollTo(animatedRef, nextScrollOffset, 0, false);
  }
}

function setDraggingWorklet(
  isDragging: SharedValue<boolean>,
  dragging: boolean,
) {
  'worklet';
  isDragging.value = dragging;
}

export {
  computeScrollbarLayout,
  computeScrollbarThumb,
  scrollFromTrackPositionWorklet,
  setDraggingWorklet,
};
