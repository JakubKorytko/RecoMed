import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import refs from '@src/refs';
import styles from './styles';
import type { CategoriesGridProps } from './types';

const CATEGORY_KEYS = [
  {
    key: refs.drug.category.cardiovascular,
    icon: 'heart-outline',
    colorKey: 'cardiology',
  },
  {
    key: refs.drug.category.antibiotics,
    icon: 'medical-outline',
    colorKey: 'success',
  },
  {
    key: refs.drug.category.painRelief,
    icon: 'bandage-outline',
    colorKey: 'warning',
  },
  { key: refs.drug.category.diabetes, icon: 'water-outline', colorKey: 'info' },
  {
    key: refs.drug.category.mentalHealth,
    icon: 'sad-outline',
    colorKey: 'neurology',
  },
  {
    key: refs.drug.category.respiratory,
    icon: 'cloud-outline',
    colorKey: 'internal',
  },
] as const;

function CategoriesGrid({ onCategorySelect }: CategoriesGridProps) {
  const { colors } = useTheme();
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
