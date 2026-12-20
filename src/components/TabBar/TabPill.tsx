import React from 'react';
import Animated from 'react-native-reanimated';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import withAlpha from '@src/theme/withAlpha';
import type { AnimatedViewStyle } from '@src/theme/animations';
import type { TabLayout } from './types';

const PILL_TRANSITION: AnimatedViewStyle = {
  transitionProperty: ['left', 'top', 'width', 'height'],
  transitionDuration: 220,
  transitionTimingFunction: 'ease-out',
};

/** Highlight that slides under the active tab; it mounts at its final spot so it only animates on change. */
function TabPill({ layout, list }: { layout: TabLayout; list: boolean }) {
  const { colors } = useTheme();

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          left: layout.x,
          top: layout.y,
          width: layout.width,
          height: layout.height,
          backgroundColor: withAlpha(colors.primary[500], 'soft'),
          borderRadius: list ? Sizes.borderRadius.md : Sizes.borderRadius.full,
        },
        list
          ? null
          : {
              borderWidth: 1,
              borderColor: withAlpha(colors.primary[500], 'intense'),
            },
        PILL_TRANSITION,
      ]}
    />
  );
}

export default TabPill;
