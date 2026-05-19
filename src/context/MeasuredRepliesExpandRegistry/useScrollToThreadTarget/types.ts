import type { ScrollViewRef } from '@components/ScrollView/types';
import type { View } from 'react-native';
import type { MeasuredRepliesExpandRegistry } from '@src/context/MeasuredRepliesExpandRegistry/types';

type ScrollThreadIntoViewProps = {
  scrollView: ScrollViewRef;
  getScrollOffset: () => number;
  threadRoot: View;
  onDone: () => void;
  offset?: number;
};

type ThreadScrollContext = {
  scrollView: ScrollViewRef | null;
  getScrollOffset: () => number;
  targetId: number | null;
  clearScrollTarget: () => void;
} | null;

type UseScrollToThreadTargetProps = {
  threadId: number;
  scrollContext: ThreadScrollContext;
  threadRoot: View | null;
  parentExpandKey: string | null;
  expandRegistry: MeasuredRepliesExpandRegistry | null;
};

export type { ScrollThreadIntoViewProps, UseScrollToThreadTargetProps };
