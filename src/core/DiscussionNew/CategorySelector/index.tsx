import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import FieldError from '@components/FieldError';
import Interactive from '@components/Interactive';
import { useTheme } from '@src/context/ThemeContext';
import { scalePulse } from '@src/theme/animations';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { CategorySelectorProps } from './types';

const ICON_POP = scalePulse({ peak: 1.35, durationMs: 260 });
const SELECT_POP = scalePulse({ peak: 1.06, durationMs: 220 });

function CategorySelector({
  label,
  categories,
  selected,
  error,
  onSelect,
}: CategorySelectorProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.section}>
      <Text style={[styles.label, { color: colors.text.primary }]}>
        {label}
        <Text style={styles.required}> *</Text>
      </Text>
      <View style={styles.pills}>
        {categories.map((cat) => {
          const isSelected = selected === cat.key;
          return (
            <Animated.View key={cat.key} style={isSelected ? SELECT_POP : null}>
              <Interactive
                style={[
                  styles.pill,
                  {
                    borderColor: isSelected ? cat.color : colors.border.default,
                    backgroundColor: isSelected
                      ? withAlpha(cat.color, 'soft')
                      : 'transparent',
                  },
                ]}
                hoverStyle={{
                  borderColor: withAlpha(cat.color, 'intense'),
                  backgroundColor: withAlpha(cat.color, 'subtle'),
                }}
                pressedScale={0.96}
                onPress={() => onSelect(cat.key)}
              >
                <Animated.View style={isSelected ? ICON_POP : null}>
                  <Ionicons
                    name={cat.icon}
                    size={18}
                    color={isSelected ? cat.color : colors.text.tertiary}
                  />
                </Animated.View>
                <Text
                  style={[
                    styles.pillText,
                    { color: isSelected ? cat.color : colors.text.secondary },
                  ]}
                >
                  {cat.label}
                </Text>
              </Interactive>
            </Animated.View>
          );
        })}
      </View>
      {error ? <FieldError message={error} /> : null}
    </View>
  );
}

export default CategorySelector;
