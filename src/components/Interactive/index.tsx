import React, { useState } from 'react';
import { Pressable } from 'react-native';
import Animated from 'react-native-reanimated';
import type { InteractiveProps } from './types';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const TRANSITION = {
  transitionProperty: ['transform', 'backgroundColor', 'borderColor'],
  transitionDuration: 150,
  transitionTimingFunction: 'ease-out',
} as const;

/** Pressable surface with an animated hover tint (web) and a press-in scale. */
function Interactive({
  children,
  onPress,
  style,
  hoverStyle,
  pressedScale = 0.98,
  hoverLift = 0,
  disabled = false,
  accessibilityLabel,
}: InteractiveProps) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  return (
    <AnimatedPressable
      accessibilityLabel={accessibilityLabel}
      disabled={disabled}
      onPress={onPress}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={[
        style,
        hovered && !disabled ? hoverStyle : null,
        TRANSITION,
        {
          transform: [
            { translateY: hovered && !disabled ? -hoverLift : 0 },
            { scale: pressed ? pressedScale : 1 },
          ],
        },
      ]}
    >
      {typeof children === 'function' ? children({ hovered }) : children}
    </AnimatedPressable>
  );
}

export default Interactive;
