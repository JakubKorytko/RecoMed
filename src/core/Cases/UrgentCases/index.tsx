import { Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import withAlpha from '@src/theme/withAlpha';
import Interactive from '@components/Interactive';
import styles from './styles';
import type { UrgentCasesProps } from './types';
import type { ViewStyle } from 'react-native';

const PULSE: ViewStyle = {
  animationName: {
    '0%': { transform: [{ scale: 1 }] },
    '50%': { transform: [{ scale: 1.14 }] },
    '100%': { transform: [{ scale: 1 }] },
  },
  animationDuration: '1400ms',
  animationIterationCount: 3,
  animationDelay: '600ms',
  animationTimingFunction: 'ease-in-out',
};

const ARROW_SHIFT: ViewStyle = {
  transitionProperty: 'transform',
  transitionDuration: 150,
};

function UrgentCases({ onPress, cases }: UrgentCasesProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();

  const urgentCases = cases.filter((c) => c.isUrgent);

  if (urgentCases.length === 0) return null;

  return (
    <Interactive
      style={[
        styles.urgentBanner,
        isWide ? styles.urgentBannerWide : null,
        {
          backgroundColor: withAlpha(colors.error, 'soft'),
          borderColor: withAlpha(colors.error, 'strong'),
        },
      ]}
      hoverStyle={{
        backgroundColor: withAlpha(colors.error, 'medium'),
        borderColor: withAlpha(colors.error, 'intense'),
      }}
      onPress={onPress}
    >
      {({ hovered }) => (
        <>
          <View
            style={[
              styles.urgentIconContainer,
              { backgroundColor: withAlpha(colors.error, 'medium') },
              PULSE,
            ]}
          >
            <Ionicons name="warning" size={20} color={colors.error} />
          </View>
          <View style={styles.urgentContent}>
            <Text style={[styles.urgentTitle, { color: colors.error }]}>
              {content('cases.urgent.urgentCase', urgentCases.length)}
            </Text>
            <Text
              style={[styles.urgentSubtitle, { color: colors.text.secondary }]}
            >
              {content('cases.urgent.tapToView')}
            </Text>
          </View>
          <Animated.View
            style={[
              ARROW_SHIFT,
              { transform: [{ translateX: hovered ? 4 : 0 }] },
            ]}
          >
            <Ionicons name="chevron-forward" size={20} color={colors.error} />
          </Animated.View>
        </>
      )}
    </Interactive>
  );
}

export default UrgentCases;
