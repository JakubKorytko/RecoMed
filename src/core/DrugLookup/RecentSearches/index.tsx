import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';

const RECENT_SEARCHES = [
  'Metformin',
  'Lisinopril',
  'Atorvastatin',
  'Omeprazole',
];

type RecentSearchesProps = {
  onSearch: (query: string) => void;
};

function RecentSearches({ onSearch }: RecentSearchesProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      {RECENT_SEARCHES.map((search, index) => (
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
