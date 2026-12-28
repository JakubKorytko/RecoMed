import { useState } from 'react';
import type { RefObject } from 'react';
import type ScrollView from '@components/ScrollView';
import type React from 'react';
import type {
  LayoutChangeEvent,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from 'react-native';

const ACTIVE_OFFSET = 140;
const SCROLL_MARGIN = 16;
// Longer than a smooth scroll takes, so an interrupted one cannot hold the mark for good.
const JUMP_TIMEOUT = 1500;

type ScrollRef = RefObject<React.ComponentRef<typeof ScrollView> | null>;

type Positions = { block: number; sections: Partial<Record<string, number>> };

/** Tracks section positions to scroll to a section and mark the one in view. */
function useSectionScroll(ids: string[], scrollRef: ScrollRef) {
  const [activeId, setActiveId] = useState(ids[0] ?? '');
  const [pos, setPos] = useState<Positions>({ block: 0, sections: {} });

  const [jump, setJump] = useState<{ y: number; until: number } | null>(null);

  const sectionY = (id: string) => pos.block + (pos.sections[id] ?? 0);

  const onBlockLayout = (e: LayoutChangeEvent) => {
    const y = e.nativeEvent.layout.y;
    setPos((cur) => (cur.block === y ? cur : { ...cur, block: y }));
  };

  const onSectionLayout = (id: string) => (e: LayoutChangeEvent) => {
    const y = e.nativeEvent.layout.y;
    setPos((cur) =>
      cur.sections[id] === y
        ? cur
        : { ...cur, sections: { ...cur.sections, [id]: y } },
    );
  };

  const scrollToSection = (id: string) => {
    setActiveId(id);
    const y = Math.max(0, sectionY(id) - SCROLL_MARGIN);
    setJump({ y, until: Date.now() + JUMP_TIMEOUT });
    scrollRef.current?.scrollTo({ y, animated: true });
  };

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement } = e.nativeEvent;
    const atBottom =
      contentOffset.y + layoutMeasurement.height >= contentSize.height - 2;
    // The clicked section stays marked while the scroll to it passes the others.
    if (jump && Date.now() < jump.until) {
      if (Math.abs(contentOffset.y - jump.y) < 2) setJump(null);
      return;
    }
    const y = contentOffset.y + ACTIVE_OFFSET;
    // The last sections are too short to ever reach the top of the view.
    const current = atBottom
      ? (ids.at(-1) ?? '')
      : ids.reduce(
          (found, id) => (sectionY(id) <= y ? id : found),
          ids[0] ?? '',
        );
    if (current !== activeId) setActiveId(current);
  };

  return {
    activeId,
    onBlockLayout,
    onSectionLayout,
    scrollToSection,
    onScroll,
  };
}

export default useSectionScroll;
