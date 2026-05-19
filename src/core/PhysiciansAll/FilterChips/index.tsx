import React from 'react';
import { View } from 'react-native';
import ScrollView from '@components/ScrollView';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { usePhysiciansAll } from '#app/PhysiciansAll/Context';
import FilterChip from './FilterChip';
import styles from './styles';

function FilterChips() {
  const { isWide } = useResponsiveLayout();
  const { filterKeys, filters, selectedFilter, setSelectedFilter } =
    usePhysiciansAll();

  if (isWide) {
    return (
      <View style={styles.wrapWide}>
        {filterKeys.map((key) => (
          <FilterChip
            key={key}
            label={filters[key]}
            isActive={selectedFilter === key}
            onPress={() => setSelectedFilter(key)}
          />
        ))}
      </View>
    );
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scroll}
    >
      {filterKeys.map((key) => (
        <FilterChip
          key={key}
          label={filters[key]}
          isActive={selectedFilter === key}
          onPress={() => setSelectedFilter(key)}
        />
      ))}
    </ScrollView>
  );
}

export default FilterChips;
