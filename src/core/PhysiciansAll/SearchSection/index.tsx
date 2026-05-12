import React from 'react';
import { View } from 'react-native';
import SearchBar from '@components/SearchBar';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { usePhysiciansAll } from '#app/PhysiciansAll/Context';
import styles from './styles';

function SearchSection() {
  const { isWide } = useResponsiveLayout();
  const { labels, searchQuery, setSearchQuery } = usePhysiciansAll();

  return (
    <View style={[styles.container, isWide ? styles.containerWide : null]}>
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder={labels.searchPlaceholder}
      />
    </View>
  );
}

export default SearchSection;
