import type { AnimatedRef, SharedValue } from 'react-native-reanimated';
import type {
  AppScrollViewProps,
  ScrollBarTrackInset,
} from '@components/ScrollView/types';

type ScrollAxis = 'horizontal' | 'vertical';

type ScrollFromTrackPositionWorkletProps<TRef extends object> = {
  trackPosition: number;
  animatedRef: AnimatedRef<TRef>;
  axis: ScrollAxis;
  contentSize: SharedValue<number>;
  scrollOffset: SharedValue<number>;
  viewportSize: SharedValue<number>;
  isInverted: SharedValue<number>;
  dragThumbOffset: SharedValue<number>;
  trackInsetStart: SharedValue<number>;
  trackInsetEnd: SharedValue<number>;
};

type ScrollbarMetrics = {
  content: number;
  inverted: number;
  viewport: number;
  scrollOffset?: number;
  trackInsetStart?: number;
  trackInsetEnd?: number;
  thumbOffset?: number;
};

type ScrollbarLayout = {
  maxScrollOffset: number;
  thumbSize: number;
  thumbTravel: number;
  visible: boolean;
};

type ScrollbarThumbResult = {
  thumbOffset: number;
  thumbSize: number;
  visible: boolean;
};

type ComputeScrollBarLayoutParams = {
  viewport: number;
  content: number;
  trackInsetStart?: number;
  trackInsetEnd?: number;
};

type UseAxisScrollbarOptions<TRef extends object> = {
  animatedRef: AnimatedRef<TRef>;
  axis: ScrollAxis;
  inverted?: boolean;
  scrollBarTrackInset?: ScrollBarTrackInset;
  onContentSizeChange?: AppScrollViewProps['onContentSizeChange'];
  onLayout?: AppScrollViewProps['onLayout'];
};

export type {
  ScrollAxis,
  ScrollFromTrackPositionWorkletProps,
  ScrollbarThumbResult,
  ScrollbarMetrics,
  ScrollbarLayout,
  ComputeScrollBarLayoutParams,
  UseAxisScrollbarOptions,
};
