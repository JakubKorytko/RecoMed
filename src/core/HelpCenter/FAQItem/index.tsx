import { Ionicons } from '@expo/vector-icons';
import React, { useLayoutEffect } from 'react';
import { Text, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Interactive from '@components/Interactive';
import {
  MEASURED_EXPAND_EASING,
  MEASURED_EXPAND_MS,
} from '@src/constants/measuredExpandAnimation';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { LayoutChangeEvent } from 'react-native';
import type { FAQItemProps } from './types';

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  const { colors } = useTheme();
  const expandProgress = useSharedValue(isOpen ? 1 : 0);
  const bodyHeightSV = useSharedValue(0);

  useLayoutEffect(() => {
    expandProgress.value = withTiming(isOpen ? 1 : 0, {
      duration: MEASURED_EXPAND_MS,
      easing: MEASURED_EXPAND_EASING,
    });
  }, [expandProgress, isOpen]);

  const onAnswerMeasure = (e: LayoutChangeEvent) => {
    bodyHeightSV.value = Math.ceil(e.nativeEvent.layout.height);
  };

  const bodyAnimatedStyle = useAnimatedStyle(() => ({
    height: bodyHeightSV.value * expandProgress.value,
    opacity: expandProgress.value,
  }));

  const chevronAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        rotate: `${interpolate(expandProgress.value, [0, 1], [0, 180])}deg`,
      },
    ],
  }));

  return (
    <Interactive
      style={[styles.item, { borderBottomColor: colors.border.default }]}
      hoverStyle={{ backgroundColor: withAlpha(colors.primary[500], 'subtle') }}
      pressedScale={1}
      onPress={onToggle}
    >
      <View style={styles.header}>
        <Text style={[styles.question, { color: colors.text.primary }]}>
          {question}
        </Text>
        <Animated.View style={chevronAnimatedStyle}>
          <Ionicons name="chevron-down" size={20} color={colors.neutral[400]} />
        </Animated.View>
      </View>
      <View style={styles.answerTrack}>
        <View
          pointerEvents="none"
          accessible={false}
          importantForAccessibility="no-hide-descendants"
          style={styles.answerMeasure}
          onLayout={onAnswerMeasure}
        >
          <Text style={[styles.answer, { color: colors.text.secondary }]}>
            {answer}
          </Text>
        </View>
        <Animated.View
          accessibilityElementsHidden={!isOpen}
          style={[styles.answerClip, bodyAnimatedStyle]}
        >
          <Text style={[styles.answer, { color: colors.text.secondary }]}>
            {answer}
          </Text>
        </Animated.View>
      </View>
    </Interactive>
  );
}

export default FAQItem;
