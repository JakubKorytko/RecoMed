import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';

const CARD_COUNT = 2;

function ResultsSkeleton() {
  const { colors } = useTheme();
  const pulse = useSharedValue(0.5);

  useEffect(() => {
    pulse.value = withRepeat(withTiming(1, { duration: 800 }), -1, true);
  }, [pulse]);

  const animatedStyle = useAnimatedStyle(() => ({ opacity: pulse.value }));
  const block = { backgroundColor: colors.background.tertiary };

  return (
    <Animated.View style={animatedStyle}>
      {Array.from({ length: CARD_COUNT }, (_, index) => (
        <View
          key={index}
          style={[
            styles.card,
            {
              backgroundColor: colors.background.card,
              borderColor: colors.border.default,
            },
          ]}
        >
          <View style={[styles.lineShort, block]} />
          <View style={[styles.lineLong, block]} />
          <View style={[styles.lineMedium, block]} />
        </View>
      ))}
    </Animated.View>
  );
}

export default ResultsSkeleton;
