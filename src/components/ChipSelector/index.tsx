import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { ChipSelectorProps } from './types';

const ChipSelector = ({
  options,
  selected,
  onToggle,
  showCheckmark = true,
  prefix = '',
  containerStyle,
}: ChipSelectorProps) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, containerStyle]}>
      {options.map((option) => {
        const isSelected = selected.includes(option);
        return (
          <TouchableOpacity
            key={option}
            style={[
              styles.chip,
              {
                backgroundColor: isSelected
                  ? withAlpha(colors.primary[500], 'soft')
                  : 'transparent',
                borderColor: isSelected
                  ? colors.primary[500]
                  : colors.border.default,
              },
            ]}
            onPress={() => onToggle(option)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.chipText,
                {
                  color: isSelected
                    ? colors.primary[500]
                    : colors.text.secondary,
                },
              ]}
              numberOfLines={1}
            >
              {prefix}
              {option}
            </Text>
            {showCheckmark && isSelected && (
              <Ionicons
                name="checkmark"
                size={14}
                color={colors.primary[500]}
              />
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default ChipSelector;
