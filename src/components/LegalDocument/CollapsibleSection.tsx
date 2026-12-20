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
import type { CollapsibleSectionProps } from './types';

function CollapsibleSection({
  section,
  index,
  isOpen,
  onToggle,
}: CollapsibleSectionProps) {
  const { colors } = useTheme();
  const progress = useSharedValue(isOpen ? 1 : 0);
  const bodyHeight = useSharedValue(0);
  const accent = section.color ?? colors.primary[500];

  useLayoutEffect(() => {
    progress.value = withTiming(isOpen ? 1 : 0, {
      duration: MEASURED_EXPAND_MS,
      easing: MEASURED_EXPAND_EASING,
    });
  }, [progress, isOpen]);

  const onMeasure = (e: LayoutChangeEvent) => {
    bodyHeight.value = Math.ceil(e.nativeEvent.layout.height);
  };
  const clipStyle = useAnimatedStyle(() => ({
    height: bodyHeight.value * progress.value,
    opacity: progress.value,
  }));
  const chevronStyle = useAnimatedStyle(() => ({
    transform: [
      { rotate: `${interpolate(progress.value, [0, 1], [0, 180])}deg` },
    ],
  }));

  const text = (
    <Text style={[styles.bodyText, { color: colors.text.secondary }]}>
      {section.content}
    </Text>
  );

  return (
    <View
      style={[
        styles.section,
        {
          backgroundColor: colors.background.secondary,
          borderColor: colors.border.default,
        },
      ]}
    >
      <Interactive
        onPress={() => onToggle(section.id)}
        pressedScale={1}
        hoverStyle={{
          backgroundColor: withAlpha(colors.primary[500], 'subtle'),
        }}
        style={styles.sectionHeader}
      >
        <View
          style={[
            styles.badge,
            {
              backgroundColor: section.icon
                ? withAlpha(accent, 'medium')
                : colors.primary[500],
            },
          ]}
        >
          {section.icon ? (
            <Ionicons name={section.icon} size={16} color={accent} />
          ) : (
            <Text style={styles.badgeText}>{index + 1}</Text>
          )}
        </View>
        <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
          {section.title}
        </Text>
        <Animated.View style={chevronStyle}>
          <Ionicons name="chevron-down" size={20} color={colors.neutral[400]} />
        </Animated.View>
      </Interactive>
      <View style={[styles.body, styles.answerTrack]}>
        <View
          pointerEvents="none"
          style={[styles.measure, styles.body]}
          onLayout={onMeasure}
        >
          {text}
        </View>
        <Animated.View style={[styles.clip, clipStyle]}>{text}</Animated.View>
      </View>
    </View>
  );
}

export default CollapsibleSection;
