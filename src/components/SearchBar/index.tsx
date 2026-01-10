import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { SearchBarProps } from './types';

const SearchBar = ({
  value,
  onChangeText,
  placeholder = 'Search...',
  onSubmit,
  onClear,
  style,
  autoFocus = false,
}: SearchBarProps) => {
  const { colors } = useTheme();

  const handleClear = () => {
    onChangeText('');
    onClear?.();
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background.secondary,
          borderColor: colors.border.default,
        },
        style,
      ]}
    >
      <Ionicons
        name="search"
        size={20}
        color={colors.neutral[400]}
        style={styles.searchIcon}
      />
      <TextInput
        style={[styles.input, { color: colors.text.primary }]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.neutral[500]}
        onSubmitEditing={onSubmit}
        autoFocus={autoFocus}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
          <Ionicons name="close-circle" size={20} color={colors.neutral[400]} />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default SearchBar;
