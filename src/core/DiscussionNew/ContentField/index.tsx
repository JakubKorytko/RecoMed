import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { ContentFieldProps } from './types';

function ContentField({
  label,
  hint,
  placeholder,
  value,
  onChange,
}: ContentFieldProps) {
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
          styles.textArea,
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
        multiline
        numberOfLines={8}
        textAlignVertical="top"
      />
    </View>
  );
}

export default ContentField;
