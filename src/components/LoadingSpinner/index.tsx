import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import { normalizeSize } from './helpers';
import type { LoadingSpinnerProps } from './types';

const LoadingSpinner = ({
  message,
  fullScreen = false,
  size = 'lg',
}: LoadingSpinnerProps) => {
  const { colors } = useTheme();
  const indicatorSize = normalizeSize(size);

  if (fullScreen) {
    return (
      <View
        style={[
          styles.fullScreen,
          { backgroundColor: colors.background.primary },
        ]}
      >
        <View style={styles.container}>
          <ActivityIndicator size={indicatorSize} color={colors.primary[500]} />
          {message && (
            <Text style={[styles.message, { color: colors.text.secondary }]}>
              {message}
            </Text>
          )}
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ActivityIndicator size={indicatorSize} color={colors.primary[500]} />
      {message && (
        <Text style={[styles.message, { color: colors.text.secondary }]}>
          {message}
        </Text>
      )}
    </View>
  );
};

export default LoadingSpinner;
