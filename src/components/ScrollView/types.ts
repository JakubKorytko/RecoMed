import type { ComponentRef, Ref } from 'react';
import type { ScrollView as RNScrollView, ScrollViewProps } from 'react-native';

/** Shrinks the scrollbar track away from scroll-view edges (e.g. content padding). */
type ScrollBarTrackInset = {
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
};

/** Options for the custom vertical scrollbar (used by ScrollView and FlatList `scrollBar`). */
type ScrollBarConfig = {
  /** Extra space between scroll content and the scrollbar track. */
  scrollBarPadding?: number;
  /** Shortens the track so it does not span padded content areas. */
  scrollBarTrackInset?: ScrollBarTrackInset;
  /**
   * When false, the scrollbar wrapper does not use flex:1 (for modals / bounded parents).
   * Defaults to true so lists inside flex panes fill available space.
   */
  scrollBarFillParent?: boolean;
};

/** Ref type for imperative scroll APIs (matches the underlying RN ScrollView). */
type ScrollViewRef = ComponentRef<typeof RNScrollView>;

type AppScrollViewProps = Omit<ScrollViewProps, 'ref'> &
  ScrollBarConfig & {
    /** Set by inverted VirtualizedList scroll containers. */
    inverted?: boolean;
    ref?: Ref<ScrollViewRef>;
  };

export type {
  AppScrollViewProps,
  ScrollBarConfig,
  ScrollBarTrackInset,
  ScrollViewRef,
};
