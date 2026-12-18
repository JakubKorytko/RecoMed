import { Ionicons } from '@expo/vector-icons';
import React, { useLayoutEffect } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {
  MEASURED_EXPAND_EASING,
  MEASURED_EXPAND_MS,
} from '@src/constants/measuredExpandAnimation';
import { useSyncedRepliesExpanded } from '@src/context/MeasuredRepliesExpandRegistry';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { LayoutChangeEvent } from 'react-native';
import type { MeasuredRepliesExpandSectionProps } from '@components/MeasuredRepliesExpandSection/types';

function MeasuredRepliesExpandSection({
  storageKey,
  labelWhenExpanded,
  labelWhenCollapsed,
  nested = false,
  leading,
  renderBody,
}: MeasuredRepliesExpandSectionProps) {
  const { colors } = useTheme();
  const accent = colors.primary[500];
  const [expanded, setExpanded] = useSyncedRepliesExpanded(storageKey);
  const expandProgress = useSharedValue(0);
  const bodyHeightSV = useSharedValue(0);

  useLayoutEffect(() => {
    expandProgress.value = withTiming(expanded ? 1 : 0, {
      duration: MEASURED_EXPAND_MS,
      easing: MEASURED_EXPAND_EASING,
    });
  }, [expandProgress, expanded]);

  const onMeasure = (e: LayoutChangeEvent) => {
    bodyHeightSV.value = Math.ceil(e.nativeEvent.layout.height);
  };

  const showGhostMeasure = !expanded;
  const showVisibleBody = expanded;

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
    <View style={styles.repliesExpandRoot}>
      <TouchableOpacity
        style={[styles.repliesToggle, nested && styles.repliesToggleNested]}
        onPress={() => setExpanded((v) => !v)}
        activeOpacity={0.7}
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        accessibilityLabel={expanded ? labelWhenExpanded : labelWhenCollapsed}
      >
        {leading}
        <View style={styles.repliesToggleLabelWrap}>
          <Text
            style={[styles.repliesToggleText, { color: accent }]}
            numberOfLines={2}
          >
            {expanded ? labelWhenExpanded : labelWhenCollapsed}
          </Text>
        </View>
        <Animated.View style={chevronAnimatedStyle}>
          <Ionicons name="chevron-down" size={16} color={accent} />
        </Animated.View>
      </TouchableOpacity>
      <View style={styles.replyExpandTrack}>
        {showGhostMeasure ? (
          <View
            pointerEvents="none"
            accessible={false}
            importantForAccessibility="no-hide-descendants"
            style={styles.replyExpandMeasure}
            onLayout={onMeasure}
          >
            <View
              style={[
                styles.replyChildren,
                nested && styles.replyChildrenNested,
              ]}
            >
              {renderBody()}
            </View>
          </View>
        ) : null}
        <Animated.View
          accessibilityElementsHidden={!expanded}
          style={[styles.replyExpandClip, bodyAnimatedStyle]}
        >
          {showVisibleBody ? (
            <View
              style={[
                styles.replyChildren,
                nested && styles.replyChildrenNested,
              ]}
              onLayout={onMeasure}
            >
              {renderBody()}
            </View>
          ) : null}
        </Animated.View>
      </View>
    </View>
  );
}

export default MeasuredRepliesExpandSection;
