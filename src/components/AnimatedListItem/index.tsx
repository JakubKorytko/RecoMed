import React from 'react';
import Animated, {
  FadeIn,
  FadeInDown,
  FadeOut,
  LinearTransition,
} from 'react-native-reanimated';
import type { AnimatedListItemProps } from './types';

const CASCADE_CARDS = 5;
const CASCADE_STEP_MS = 70;

/** List row that cascades in on first view, fades in later, fades out, and glides when the order changes. */
function AnimatedListItem({
  index,
  cascade,
  animateLayout = true,
  children,
}: AnimatedListItemProps) {
  const entering =
    cascade && index < CASCADE_CARDS
      ? FadeInDown.delay(index * CASCADE_STEP_MS).duration(320)
      : FadeIn.duration(200);

  return (
    <Animated.View
      entering={entering}
      exiting={FadeOut.duration(120)}
      layout={animateLayout ? LinearTransition.duration(260) : undefined}
    >
      {children}
    </Animated.View>
  );
}

export default AnimatedListItem;
