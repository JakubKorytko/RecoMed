import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { QuickFilterChipProps } from './types';

function QuickFilterChip({ filter, isActive, onPress }: QuickFilterChipProps) {
  const { colors } = useTheme();
  const isUrgentFilter = filter.key === 'urgent';
  const activeColor = isUrgentFilter ? colors.error : colors.primary[500];
  const inactiveTextColor = isUrgentFilter
    ? colors.error
    : colors.text.secondary;
  const iconColor = isActive ? activeColor : inactiveTextColor;

  return (
    <TouchableOpacity
      style={[
        styles.chip,
        {
          backgroundColor: colors.background.secondary,
          borderColor: colors.border.default,
        },
        isActive && {
          backgroundColor: withAlpha(activeColor, 'soft'),
          borderColor: withAlpha(activeColor, 'intense'),
        },
      ]}
      onPress={onPress}
    >
      <Ionicons name={filter.icon} size={14} color={iconColor} />
      <Text
        style={[
          styles.text,
          { color: inactiveTextColor },
          isActive && { color: activeColor },
        ]}
      >
        {filter.label}
      </Text>
    </TouchableOpacity>
  );
}

export default QuickFilterChip;
