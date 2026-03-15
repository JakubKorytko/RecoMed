import React from 'react';
import { ScrollView, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { usePhysiciansAll } from '#app/PhysiciansAll/Context';
import styles from './styles';

function FilterChips() {
  const { colors } = useTheme();
  const { filterKeys, filters, selectedFilter, setSelectedFilter } =
    usePhysiciansAll();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scroll}
    >
      {filterKeys.map((key) => (
        <TouchableOpacity
          key={key}
          style={[
            styles.chip,
            {
              backgroundColor: colors.background.secondary,
              borderColor: colors.border.default,
            },
            selectedFilter === key && {
              backgroundColor: colors.primary[500],
              borderColor: colors.primary[500],
            },
          ]}
          onPress={() => setSelectedFilter(key)}
        >
          <Text
            style={[
              styles.chipText,
              { color: colors.text.secondary },
              selectedFilter === key && { color: '#FFFFFF' },
            ]}
          >
            {filters[key]}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

export default FilterChips;
