import React, { useState } from 'react';
import { TextInput, TouchableOpacity } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import { FOCUS_TRANSITION } from '@src/theme/animations';
import INPUT_LIMITS from '@src/constants/inputLimits';
import styles from './styles';
import type { SearchBarProps } from './types';

const SearchBar = ({
  value,
  onChangeText,
  placeholder,
  onSubmit,
  onClear,
  style,
  autoFocus = false,
}: SearchBarProps) => {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);

  const handleClear = () => {
    onChangeText('');
    onClear?.();
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: colors.background.secondary,
          borderColor: focused
            ? withAlpha(colors.primary[500], 'intense')
            : colors.border.default,
        },
        style,
        FOCUS_TRANSITION,
      ]}
    >
      <Ionicons
        name="search"
        size={20}
        color={colors.neutral[400]}
        style={styles.searchIcon}
      />
      <TextInput
        style={[
          styles.input,
          styles.inputNoOutline,
          { color: colors.text.primary },
        ]}
        value={value}
        onChangeText={onChangeText}
        maxLength={INPUT_LIMITS.searchQuery}
        placeholder={placeholder}
        placeholderTextColor={colors.neutral[500]}
        onSubmitEditing={onSubmit}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        autoFocus={autoFocus}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
      />
      {value.length > 0 && (
        <Animated.View
          entering={FadeIn.duration(150)}
          exiting={FadeOut.duration(120)}
        >
          <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
            <Ionicons
              name="close-circle"
              size={20}
              color={colors.neutral[400]}
            />
          </TouchableOpacity>
        </Animated.View>
      )}
    </Animated.View>
  );
};

export default SearchBar;
