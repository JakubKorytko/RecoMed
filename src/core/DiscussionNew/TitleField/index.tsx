import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { TitleFieldProps } from './types';

function TitleField({
  label,
  hint,
  placeholder,
  value,
  maxLength,
  onChange,
}: TitleFieldProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.section}>
      <Text style={[styles.label, { color: colors.text.primary }]}>
        {label}
      </Text>
      <Text style={[styles.hint, { color: colors.text.tertiary }]}>{hint}</Text>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: colors.background.secondary,
            borderColor: colors.border.default,
            color: colors.text.primary,
          },
        ]}
        placeholder={placeholder}
        placeholderTextColor={colors.neutral[500]}
        value={value}
        onChangeText={onChange}
        maxLength={maxLength}
      />
      <Text style={[styles.charCount, { color: colors.text.tertiary }]}>
        {value.length}/{maxLength}
      </Text>
    </View>
  );
}

export default TitleField;
