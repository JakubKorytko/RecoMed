import React from 'react';
import { Image, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { shouldShowOnlineIndicators } from '@src/utils/featureFlags';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles, { getImageStyle, avatarSizes } from './styles';
import { getInitials } from './helpers';
import type { AvatarProps } from './types';
import type { AnimatedViewStyle } from '@src/theme/animations';

const PULSE_ANIMATION: AnimatedViewStyle = {
  animationName: {
    from: { transform: [{ scale: 1 }], opacity: 0.55 },
    to: { transform: [{ scale: 2.4 }], opacity: 0 },
  },
  animationDuration: '2200ms',
  animationIterationCount: 'infinite',
  animationTimingFunction: 'ease-out',
};

const Avatar = ({
  uri,
  name,
  size = 'md',
  isOnline = false,
  showStatus = false,
  pulseWhenOnline = false,
}: AvatarProps) => {
  const { colors } = useTheme();
  const { size: dimension, fontSize } = avatarSizes[size];
  const initials = getInitials(name);
  const statusSize = dimension * 0.28;
  const shouldShowStatus = showStatus && shouldShowOnlineIndicators();

  return (
    <View style={[styles.container, { width: dimension, height: dimension }]}>
      {uri ? (
        <Image
          source={{ uri }}
          style={[
            styles.image,
            getImageStyle(dimension),
            {
              backgroundColor: colors.background.tertiary,
            },
          ]}
        />
      ) : (
        <View
          style={[
            styles.fallback,
            getImageStyle(dimension),
            {
              backgroundColor: withAlpha(colors.primary[500], 'medium'),
            },
          ]}
        >
          <Text
            style={[styles.initials, { fontSize, color: colors.primary[300] }]}
          >
            {initials}
          </Text>
        </View>
      )}
      {shouldShowStatus && isOnline && pulseWhenOnline && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.statusIndicator,
            getImageStyle(statusSize),
            {
              backgroundColor: colors.status.online,
              ...PULSE_ANIMATION,
            },
          ]}
        />
      )}
      {shouldShowStatus && (
        <View
          style={[
            styles.statusIndicator,
            getImageStyle(statusSize),
            {
              backgroundColor: isOnline
                ? colors.status.online
                : colors.status.offline,
              borderWidth: statusSize * 0.2,
              borderColor: colors.background.primary,
            },
          ]}
        />
      )}
    </View>
  );
};

export default Avatar;
