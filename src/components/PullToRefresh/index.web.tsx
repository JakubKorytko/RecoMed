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

/** Cancels a downward drag from the top, so the browser does not reload on top of this refresh. */
const useNoBrowserReload = (zone: HTMLDivElement | null) => {
  useEffect(() => {
    if (!zone) return undefined;
    let startY = 0;
    let atTop = false;
    const start = (event: globalThis.TouchEvent) => {
      startY = event.touches[0].clientY;
      atTop = !isScrolledDown(event.target as Element, zone);
    };
    const move = (event: globalThis.TouchEvent) => {
      const down = event.touches[0].clientY > startY;
      if (atTop && down && event.cancelable) event.preventDefault();
    };
    zone.addEventListener('touchstart', start, { passive: true });
    zone.addEventListener('touchmove', move, { passive: false });
    return () => {
      zone.removeEventListener('touchstart', start);
      zone.removeEventListener('touchmove', move);
    };
  }, [zone]);
};

/** react-native-web ignores `refreshControl`, so a downward touch drag is read here. */
function PullToRefresh({ refreshControl, children }: PullToRefreshProps) {
  const { colors } = useTheme();
  const [start, setStart] = useState<number | null>(null);
  const [pull, setPull] = useState(0);
  const [zoneNode, setZoneNode] = useState<HTMLDivElement | null>(null);
  useNoBrowserReload(zoneNode);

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
      ref: setZoneNode,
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
