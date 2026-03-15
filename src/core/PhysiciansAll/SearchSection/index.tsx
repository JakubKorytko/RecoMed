import React from 'react';
import { View } from 'react-native';
import SearchBar from '@components/SearchBar';
import { usePhysiciansAll } from '#app/PhysiciansAll/Context';
import styles from './styles';

function SearchSection() {
  const { labels, searchQuery, setSearchQuery } = usePhysiciansAll();

  return (
    <View style={styles.container}>
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder={labels.searchPlaceholder}
      />
    </View>
  );
}

export default SearchSection;
