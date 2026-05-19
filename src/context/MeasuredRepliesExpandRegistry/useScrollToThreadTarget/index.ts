import { useLayoutEffect, useSyncExternalStore } from 'react';
import { MEASURED_EXPAND_MS } from '@src/constants/measuredExpandAnimation';
import scrollThreadIntoView from './scrollThreadIntoView';
import type { UseScrollToThreadTargetProps } from './types';

const SCROLL_LAYOUT_DELAY_MS = 80;

const noopSubscribe = () => () => {};

const readExpandedTrue = () => true;

function useScrollToThreadTarget({
  threadId,
  scrollContext,
  threadRoot,
  parentExpandKey,
  expandRegistry,
}: UseScrollToThreadTargetProps) {
  const trackParentExpand = parentExpandKey !== null && expandRegistry !== null;
  const parentExpanded = useSyncExternalStore(
    trackParentExpand ? expandRegistry.subscribe : noopSubscribe,
    trackParentExpand
      ? () => expandRegistry.get(parentExpandKey)
      : readExpandedTrue,
    readExpandedTrue,
  );

  useLayoutEffect(() => {
    if (
      scrollContext?.targetId !== threadId ||
      !scrollContext.scrollView ||
      !threadRoot
    ) {
      return;
    }

    if (parentExpandKey && expandRegistry) {
      expandRegistry.set(parentExpandKey, true);
    }

    const { scrollView, getScrollOffset, clearScrollTarget } = scrollContext;

    let cancelled = false;
    let cancelScroll: (() => void) | undefined;

    const runScroll = () => {
      if (cancelled) {
        return;
      }
      cancelScroll = scrollThreadIntoView({
        scrollView,
        getScrollOffset,
        threadRoot,
        onDone: clearScrollTarget,
      });
    };

    const waitForExpand = trackParentExpand && !parentExpanded;
    const delay = waitForExpand
      ? MEASURED_EXPAND_MS + SCROLL_LAYOUT_DELAY_MS
      : SCROLL_LAYOUT_DELAY_MS;

    const timeoutId = setTimeout(() => {
      requestAnimationFrame(() => {
        requestAnimationFrame(runScroll);
      });
    }, delay);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
      cancelScroll?.();
    };
  }, [
    expandRegistry,
    parentExpandKey,
    parentExpanded,
    scrollContext,
    threadId,
    threadRoot,
    trackParentExpand,
  ]);
}

export default useScrollToThreadTarget;
