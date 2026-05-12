import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import styles from './styles';
import type { SortFilter } from '@src/types/filters';
import type { QuickFiltersProps } from './types';

function QuickFilters({ activeFilter, onFilterChange }: QuickFiltersProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();

  const filters: {
    key: SortFilter;
    icon: keyof typeof Ionicons.glyphMap;
    label: string;
  }[] = [
    {
      key: 'urgent',
      icon: 'warning-outline',
      label: content('cases.urgentOnly'),
    },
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
      {isWide ? (
        <View style={styles.scrollHost}>
          <View style={[styles.wrapContainer, styles.wrapContainerWide]}>
            {filters.map((filter) => {
              const isActive = activeFilter === filter.key;
              const isUrgentFilter = filter.key === 'urgent';
              const activeColor = isUrgentFilter
                ? colors.error
                : colors.primary[500];
              const inactiveTextColor = isUrgentFilter
                ? colors.error
                : colors.text.secondary;
              const iconColor = isActive ? '#FFFFFF' : inactiveTextColor;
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
                      backgroundColor: activeColor,
                      borderColor: activeColor,
                    },
                  ]}
                  onPress={() => onFilterChange(filter.key)}
                >
                  <Ionicons name={filter.icon} size={14} color={iconColor} />
                  <Text
                    style={[
                      styles.text,
                      { color: inactiveTextColor },
                      isActive && { color: '#FFFFFF' },
                    ]}
                  >
                    {filter.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
          style={styles.scrollHost}
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.key;
            const isUrgentFilter = filter.key === 'urgent';
            const activeColor = isUrgentFilter
              ? colors.error
              : colors.primary[500];
            const inactiveTextColor = isUrgentFilter
              ? colors.error
              : colors.text.secondary;
            const iconColor = isActive ? '#FFFFFF' : inactiveTextColor;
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
                    backgroundColor: activeColor,
                    borderColor: activeColor,
                  },
                ]}
                onPress={() => onFilterChange(filter.key)}
              >
                <Ionicons name={filter.icon} size={14} color={iconColor} />
                <Text
                  style={[
                    styles.text,
                    { color: inactiveTextColor },
                    isActive && { color: '#FFFFFF' },
                  ]}
                >
                  {filter.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}

export default QuickFilters;
