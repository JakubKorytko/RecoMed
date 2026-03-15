import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useAPI } from '@api';
import styles from './styles';
import type { RecentSearchesProps } from './types';

function RecentSearches({ onSearch }: RecentSearchesProps) {
  const { colors } = useTheme();
  const { value: recentSearches } = useAPI('user$getRecentSearches', {
    placeholder: [],
  });

  return (
    <View style={styles.container}>
      {recentSearches.map((search, index) => (
        <TouchableOpacity
          key={index}
          style={styles.item}
          onPress={() => onSearch(search)}
        >
          <Ionicons name="time-outline" size={16} color={colors.neutral[400]} />
          <Text style={[styles.text, { color: colors.text.secondary }]}>
            {search}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

export default RecentSearches;
