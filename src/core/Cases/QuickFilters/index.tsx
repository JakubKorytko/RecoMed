import React from 'react';
import { View } from 'react-native';
import ScrollView from '@components/ScrollView';
import { useContent } from '@src/context/ContentContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import QuickFilterChip from './QuickFilterChip';
import styles from './styles';
import type { QuickFiltersList, QuickFiltersProps } from './types';

function QuickFilters({ activeFilter, onFilterChange }: QuickFiltersProps) {
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();

  const filters: QuickFiltersList = [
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
            {filters.map((filter) => (
              <QuickFilterChip
                key={filter.key}
                filter={filter}
                isActive={activeFilter === filter.key}
                onPress={() => onFilterChange(filter.key)}
              />
            ))}
          </View>
        </View>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
          style={styles.scrollHost}
        >
          {filters.map((filter) => (
            <QuickFilterChip
              key={filter.key}
              filter={filter}
              isActive={activeFilter === filter.key}
              onPress={() => onFilterChange(filter.key)}
            />
          ))}
        </ScrollView>
      )}
    </View>
  );
}

export default QuickFilters;
