import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import Animated, { FadeInDown } from 'react-native-reanimated';
import Interactive from '@components/Interactive';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import { scalePulse } from '@src/theme/animations';
import type { LikeButtonProps } from './types';

// Re-applying the same animation does nothing, so each click switches between two lookalikes.
const HEART_POPS = [1.45, 1.46].map((peak) =>
  scalePulse({ peak, peakAt: 40, durationMs: 350 }),
);

/** Heart and count that pops on every press and slides the new count in. */
function LikeButton({
  liked,
  count,
  onPress,
  iconSize,
  idleIconColor,
  idleTextColor,
  style,
  textStyle,
}: LikeButtonProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const [pressCount, setPressCount] = useState(0);
  const tint = liked ? colors.error : undefined;

  return (
    <Interactive
      style={style}
      pressedScale={0.92}
      accessibilityLabel={`${content('common.like')}, ${count}`}
      onPress={() => {
        setPressCount((n) => n + 1);
        onPress();
      }}
    >
      <Animated.View style={pressCount > 0 ? HEART_POPS[pressCount % 2] : null}>
        <Ionicons
          name={liked ? 'heart' : 'heart-outline'}
          size={iconSize}
          color={tint ?? idleIconColor}
        />
      </Animated.View>
      <Animated.Text
        key={count}
        entering={pressCount > 0 ? FadeInDown.duration(220) : undefined}
        style={[textStyle, { color: tint ?? idleTextColor }]}
      >
        {count}
      </Animated.Text>
    </Interactive>
  );
}

export default LikeButton;
