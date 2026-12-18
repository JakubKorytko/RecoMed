import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { CategorySelectorProps } from './types';

function CategorySelector({
  label,
  hint,
  categories,
  selected,
  onSelect,
}: CategorySelectorProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.section}>
      <Text style={[styles.label, { color: colors.text.primary }]}>
        {label}
      </Text>
      <Text style={[styles.hint, { color: colors.text.tertiary }]}>{hint}</Text>
      <View style={styles.categoriesGrid}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.key}
            style={[
              styles.categoryCard,
              {
                backgroundColor: colors.background.secondary,
                borderColor: colors.border.default,
              },
              selected === cat.key && {
                borderColor: cat.color,
                borderWidth: 2,
              },
            ]}
            onPress={() => onSelect(cat.key)}
          >
            <View
              style={[
                styles.categoryIcon,
                { backgroundColor: withAlpha(cat.color, 'medium') },
              ]}
            >
              <Ionicons name={cat.icon} size={24} color={cat.color} />
            </View>
            <Text
              style={[
                styles.categoryLabel,
                { color: colors.text.secondary },
                selected === cat.key && { color: cat.color },
              ]}
            >
              {cat.label}
            </Text>
            {selected === cat.key && (
              <View
                style={[styles.categoryCheck, { backgroundColor: cat.color }]}
              >
                <Ionicons name="checkmark" size={12} color="#FFFFFF" />
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

export default CategorySelector;
