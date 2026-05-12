import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { CATEGORY_KEYS } from '#app/DrugLookup/DrugList/helpers';
import styles from './styles';
import type { CategoriesGridProps } from './types';

function CategoriesGrid({ onCategorySelect }: CategoriesGridProps) {
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const { contentGroup } = useContent();
  const categoryLabels = contentGroup('drugLookup.categories');

  const categories = CATEGORY_KEYS.map((cat) => ({
    ...cat,
    label: categoryLabels[cat.key],
    color: ['success', 'warning', 'info'].includes(cat.colorKey)
      ? colors[cat.colorKey as 'success' | 'warning' | 'info']
      : colors.specializations[
          cat.colorKey as keyof typeof colors.specializations
        ],
  }));

  return (
    <View style={styles.grid}>
      {categories.map((category, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.card,
            isWide ? styles.cardWide : null,
            { backgroundColor: colors.background.secondary },
          ]}
          onPress={() => onCategorySelect(category.key)}
        >
          <View
            style={[styles.icon, { backgroundColor: category.color + '20' }]}
          >
            <Ionicons name={category.icon} size={24} color={category.color} />
          </View>
          <Text style={[styles.label, { color: colors.text.secondary }]}>
            {category.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

export default CategoriesGrid;
