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

type ScrollRef = RefObject<React.ComponentRef<typeof ScrollView> | null>;

type Positions = { block: number; sections: Partial<Record<string, number>> };

/** Tracks section positions to scroll to a section and mark the one in view. */
function useSectionScroll(ids: string[], scrollRef: ScrollRef) {
  const [activeId, setActiveId] = useState(ids[0] ?? '');
  const [pos, setPos] = useState<Positions>({ block: 0, sections: {} });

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
    scrollRef.current?.scrollTo({ y, animated: true });
  };

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = e.nativeEvent.contentOffset.y + ACTIVE_OFFSET;
    const current = ids.reduce(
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
