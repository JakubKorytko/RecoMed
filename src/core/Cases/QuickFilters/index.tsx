import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { SortFilter } from '#app/Cases/CasesList/types';
import type { QuickFiltersProps } from './types';

function QuickFilters({ activeFilter, onFilterChange }: QuickFiltersProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  const filters: {
    key: SortFilter;
    icon: keyof typeof Ionicons.glyphMap;
    label: string;
  }[] = [
    { key: 'latest', icon: 'time-outline', label: content('common.latest') },
    {
      key: 'mostLiked',
      icon: 'heart-outline',
      label: content('cases.mostLiked'),
    },
    {
      key: 'mostDiscussed',
      icon: 'chatbubble-outline',
      label: content('cases.mostDiscussed'),
    },
    {
      key: 'withImages',
      icon: 'images-outline',
      label: content('cases.withImages'),
    },
  ];

  return (
    <View style={styles.row}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter.key;
          return (
            <TouchableOpacity
              key={filter.key}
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
              onPress={() => onFilterChange(filter.key)}
            >
              <Ionicons
                name={filter.icon}
                size={14}
                color={isActive ? '#FFFFFF' : colors.text.secondary}
              />
              <Text
                style={[
                  styles.text,
                  { color: colors.text.secondary },
                  isActive && { color: '#FFFFFF' },
                ]}
              >
                {filter.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

export default QuickFilters;
