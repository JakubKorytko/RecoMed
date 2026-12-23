import React from 'react';
import Animated, { FadeInDown } from 'react-native-reanimated';
import type { RevealProps } from './types';

const STEP_MS = 90;

/** Fades a block in from below, staggered by index; plays nothing when disabled. */
function Reveal({ index, play, style, children }: RevealProps) {
  return (
    <Animated.View
      style={style}
      entering={
        play ? FadeInDown.delay(index * STEP_MS).duration(360) : undefined
      }
    >
      {children}
    </Animated.View>
  );
}

export default Reveal;
