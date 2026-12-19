import React from 'react';
import { Text } from 'react-native';
import Interactive from '@components/Interactive';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { FilterChipProps } from '#app/PhysiciansAll/types';

function FilterChip({ label, isActive, onPress }: FilterChipProps) {
  const { colors } = useTheme();

  return (
    <Interactive
      style={[
        styles.chip,
        {
          backgroundColor: isActive
            ? withAlpha(colors.primary[500], 'soft')
            : 'transparent',
          borderColor: isActive ? colors.primary[500] : colors.border.default,
        },
      ]}
      hoverStyle={{
        borderColor: withAlpha(colors.primary[500], 'intense'),
        backgroundColor: withAlpha(colors.primary[500], 'subtle'),
      }}
      pressedScale={0.95}
      onPress={onPress}
    >
      <Text
        style={[
          styles.chipText,
          { color: isActive ? colors.primary[500] : colors.text.secondary },
        ]}
      >
        {label}
      </Text>
    </Interactive>
  );
}

export default FilterChip;
