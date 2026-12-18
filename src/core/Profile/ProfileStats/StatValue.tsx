import React from 'react';
import { Text } from 'react-native';
import useCountUp from '@src/hooks/useCountUp';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { StatValueProps } from './types';

/** Number that counts up once per session, optionally grouped with locale separators. */
function StatValue({ value, statKey, grouped = false }: StatValueProps) {
  const { colors } = useTheme();
  const animated = useCountUp(value, `profile-${statKey}`);

  return (
    <Text style={[styles.value, { color: colors.text.primary }]}>
      {grouped ? animated.toLocaleString() : animated}
    </Text>
  );
}

export default StatValue;
