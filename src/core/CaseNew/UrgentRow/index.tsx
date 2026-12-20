import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import Switch from '@components/Switch';
import { useTheme } from '@src/context/ThemeContext';
import { scalePulse } from '@src/theme/animations';
import withAlpha from '@src/theme/withAlpha';
import { useCaseNew } from '#app/CaseNew/Context';
import styles, { rowTransition, textTransition } from './styles';

const ICON_PULSE = scalePulse({ peak: 1.4, durationMs: 360 });

function UrgentRow() {
  const { colors } = useTheme();
  const { labels, state, actions } = useCaseNew();
  const tint = state.isUrgent ? colors.error : colors.text.tertiary;

  return (
    <Animated.View
      style={[
        styles.row,
        {
          borderColor: state.isUrgent
            ? withAlpha(colors.error, 'intense')
            : colors.border.default,
          backgroundColor: state.isUrgent
            ? withAlpha(colors.error, 'subtle')
            : 'transparent',
        },
        rowTransition,
      ]}
    >
      <Animated.View style={state.isUrgent ? ICON_PULSE : null}>
        <Ionicons name="warning-outline" size={20} color={tint} />
      </Animated.View>
      <View style={styles.textBlock}>
        <Animated.Text style={[styles.title, { color: tint }, textTransition]}>
          {labels.urgentTitle}
        </Animated.Text>
        <Animated.Text
          style={[styles.message, { color: colors.text.secondary }]}
        >
          {labels.urgentMessage}
        </Animated.Text>
      </View>
      <Switch
        value={state.isUrgent}
        onValueChange={actions.setIsUrgent}
        trackColor={{ false: colors.neutral[400], true: colors.error }}
        thumbColor="#FFFFFF"
      />
    </Animated.View>
  );
}

export default UrgentRow;
