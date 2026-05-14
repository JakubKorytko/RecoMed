import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { FilterChipProps } from '#app/PhysiciansAll/types';

function FilterChip({ label, isActive, onPress }: FilterChipProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.chip,
        {
          backgroundColor: colors.background.secondary,
          borderColor: colors.border.default,
        },
        isActive && {
          backgroundColor: colors.primary[500],
          borderColor: colors.primary[500],
        },
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.chipText,
          { color: colors.text.secondary },
          isActive && { color: '#FFFFFF' },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export default FilterChip;
