import React, { createElement, useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import styles, { zone } from './styles';
import type { PullToRefreshProps } from './types';
import type { TouchEvent } from 'react';

const TRIGGER_PX = 70;
const RESISTANCE = 0.5;

/** True when something between the touched node and the zone is scrolled down. */
const isScrolledDown = (node: Element | null, zone: Element): boolean => {
  if (!node || node === zone) return false;
  return node.scrollTop > 0 || isScrolledDown(node.parentElement, zone);
};

/** The browser's own pull to reload reads this from the page, not from an inner box. */
const useNoBrowserReload = () => {
  useEffect(() => {
    document.documentElement.style.overscrollBehaviorY = 'contain';
    document.body.style.overscrollBehaviorY = 'contain';
  }, []);
};

/** react-native-web ignores `refreshControl`, so a downward touch drag is read here. */
function PullToRefresh({ refreshControl, children }: PullToRefreshProps) {
  const { colors } = useTheme();
  const [start, setStart] = useState<number | null>(null);
  const [pull, setPull] = useState(0);
  useNoBrowserReload();

  if (!refreshControl) return <>{children}</>;
  const { refreshing, onRefresh } = refreshControl.props;

  const handleStart = (event: TouchEvent) => {
    const atTop = !isScrolledDown(event.target as Element, event.currentTarget);
    setStart(atTop ? event.touches[0].clientY : null);
  };

  const handleMove = (event: TouchEvent) => {
    if (start === null) return;
    const distance = event.touches[0].clientY - start;
    setPull(Math.max(0, distance * RESISTANCE));
  };

  const handleEnd = () => {
    if (pull >= TRIGGER_PX && !refreshing) onRefresh?.();
    setStart(null);
    setPull(0);
  };

  const height = refreshing ? TRIGGER_PX : Math.min(pull, TRIGGER_PX);

  return createElement(
    'div',
    {
      style: zone,
      onTouchStart: handleStart,
      onTouchMove: handleMove,
      onTouchEnd: handleEnd,
      onTouchCancel: handleEnd,
    },
    height > 0 ? (
      <View style={[styles.indicator, { height }]}>
        <ActivityIndicator
          color={colors.primary[500]}
          animating={refreshing || pull >= TRIGGER_PX}
          hidesWhenStopped={false}
        />
      </View>
    ) : null,
    children,
  );
}

export default PullToRefresh;
