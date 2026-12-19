import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Interactive from '@components/Interactive';
import { useTheme } from '@src/context/ThemeContext';
import { scalePulse } from '@src/theme/animations';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { ChipSelectorProps } from './types';

const SELECT_POP = scalePulse({ peak: 1.08, durationMs: 220 });

const ChipSelector = ({
  options,
  selected,
  onToggle,
  showCheckmark = true,
  prefix = '',
  maxSelected,
  containerStyle,
}: ChipSelectorProps) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, containerStyle]}>
      {options.map((option) => {
        const isSelected = selected.includes(option);
        const isLocked =
          maxSelected !== undefined &&
          selected.length >= maxSelected &&
          !isSelected;
        return (
          <Animated.View
            key={option}
            style={[
              styles.chipWrapper,
              isSelected ? SELECT_POP : null,
              isLocked ? styles.chipLocked : null,
            ]}
          >
            <Interactive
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
              hoverStyle={{
                borderColor: withAlpha(colors.primary[500], 'intense'),
                backgroundColor: withAlpha(colors.primary[500], 'subtle'),
              }}
              pressedScale={0.95}
              disabled={isLocked}
              onPress={() => onToggle(option)}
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
            </Interactive>
          </Animated.View>
        );
      })}
    </View>
  );
};

export default ChipSelector;
