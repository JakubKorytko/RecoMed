import { useLayoutEffect, useRef, useState } from 'react';
import {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { PILL_TIMING_MS } from '@components/PersistentNavBar/helpers';
import Sizes from '@src/theme/sizes';
import useOnChange from '@src/hooks/useOnChange';
import type {
  HorizontalSlot,
  LastApplied,
  LastAppliedHorizontal,
  LastAppliedVertical,
  NavTabPillAxis,
  NavTabPillSlot,
  VerticalSlot,
} from './types';
import type { LayoutChangeEvent } from 'react-native';

function slotsEqual(
  axis: NavTabPillAxis,
  a: NavTabPillSlot,
  b: NavTabPillSlot,
): boolean {
  if (axis === 'horizontal') {
    const ha = a as HorizontalSlot;
    const hb = b as HorizontalSlot;
    return ha.x === hb.x && ha.width === hb.width && ha.height === hb.height;
  }
  const va = a as VerticalSlot;
  const vb = b as VerticalSlot;
  return va.y === vb.y && va.height === vb.height;
}

function lastAppliedMatchesSlot(
  axis: NavTabPillAxis,
  last: LastApplied,
  slot: NavTabPillSlot,
): boolean {
  if (axis === 'horizontal') {
    const hLast = last as LastAppliedHorizontal;
    const hSlot = slot as HorizontalSlot;
    return (
      hLast.x === hSlot.x &&
      hLast.width === hSlot.width &&
      hLast.height === hSlot.height
    );
  }
  const vLast = last as LastAppliedVertical;
  const vSlot = slot as VerticalSlot;
  return vLast.y === vSlot.y && vLast.height === vSlot.height;
}

function buildLastApplied(
  axis: NavTabPillAxis,
  index: number,
  slot: NavTabPillSlot,
): LastApplied {
  if (axis === 'horizontal') {
    const hSlot = slot as HorizontalSlot;
    return {
      index,
      x: hSlot.x,
      width: hSlot.width,
      height: hSlot.height,
    };
  }
  const vSlot = slot as VerticalSlot;
  return { index, y: vSlot.y, height: vSlot.height };
}

function useNavTabPill(
  itemCount: number,
  activeIndex: number,
  axis: NavTabPillAxis,
) {
  const [slots, setSlots] = useState<(NavTabPillSlot | null)[]>(() =>
    Array.from({ length: itemCount }, () => null),
  );
  // eslint-disable-next-line no-restricted-syntax -- Animation bookkeeping that never affects rendering
  const pillSyncRef = useRef<{
    skipTiming: boolean;
    lastApplied: LastApplied | null;
  }>({ skipTiming: true, lastApplied: null });

  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const pillWidth = useSharedValue(0);
  const pillHeight = useSharedValue(0);

  useOnChange(
    [itemCount],
    () => setSlots(Array.from({ length: itemCount }, () => null)),
    { skipMount: true },
  );

  useLayoutEffect(() => {
    pillSyncRef.current = { skipTiming: true, lastApplied: null };
  }, [itemCount]);

  const handleItemLayout = (index: number) => (e: LayoutChangeEvent) => {
    const layout = e.nativeEvent.layout;
    const nextSlot: NavTabPillSlot =
      axis === 'horizontal'
        ? {
            x: layout.x,
            width: layout.width,
            height: layout.height,
          }
        : { y: layout.y, height: layout.height };

    setSlots((prev) => {
      const next = [...prev];
      const cur = next[index];
      if (cur && slotsEqual(axis, cur, nextSlot)) {
        return prev;
      }
      next[index] = nextSlot;
      return next;
    });
  };

  useLayoutEffect(() => {
    if (activeIndex < 0) {
      return;
    }
    const slot = slots[activeIndex];
    if (!slot) {
      return;
    }
    const last = pillSyncRef.current.lastApplied;
    if (
      last &&
      last.index === activeIndex &&
      lastAppliedMatchesSlot(axis, last, slot)
    ) {
      return;
    }
    const duration = pillSyncRef.current.skipTiming ? 0 : PILL_TIMING_MS;
    const easing = Easing.out(Easing.cubic);

    if (axis === 'horizontal') {
      const hSlot = slot as HorizontalSlot;
      translateX.value = withTiming(hSlot.x, { duration, easing });
      pillWidth.value = withTiming(hSlot.width, { duration, easing });
      pillHeight.value = withTiming(hSlot.height, { duration, easing });
    } else {
      const vSlot = slot as VerticalSlot;
      translateY.value = withTiming(vSlot.y, { duration, easing });
      pillHeight.value = withTiming(vSlot.height, { duration, easing });
    }

    pillSyncRef.current = {
      skipTiming: false,
      lastApplied: buildLastApplied(axis, activeIndex, slot),
    };
  }, [activeIndex, axis, pillHeight, pillWidth, slots, translateX, translateY]);

  const pillAnimatedStyle = useAnimatedStyle(() => {
    const borderRadius = Sizes.borderRadius.lg;
    if (axis === 'horizontal') {
      return {
        transform: [{ translateX: translateX.value }],
        width: pillWidth.value,
        height: pillHeight.value,
        borderRadius,
        opacity: pillWidth.value > 0 && pillHeight.value > 0 ? 1 : 0,
      };
    }
    return {
      transform: [{ translateY: translateY.value }],
      height: pillHeight.value,
      borderRadius,
      opacity: pillHeight.value > 0 ? 1 : 0,
    };
  });

  const showPill = activeIndex >= 0 && slots[activeIndex] !== null;

  return { handleItemLayout, pillAnimatedStyle, showPill };
}

export { useNavTabPill };
export type { NavTabPillAxis };
