import React from 'react';
import { Platform, Text, TextInput, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { FormFieldProps } from './types';

const FormField = ({
  label,
  required = false,
  error,
  hint,
  maxLength,
  showCharCount = false,
  containerStyle,
  multiline = false,
  numberOfLines = 1,
  value,
  ...inputProps
}: FormFieldProps) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={[styles.label, { color: colors.text.primary }]}>
        {label}
        {required && <Text style={styles.required}> *</Text>}
      </Text>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: colors.background.secondary,
            borderColor: error ? colors.error : colors.border.default,
            color: colors.text.primary,
          },
          multiline && styles.textArea,
          multiline && numberOfLines > 1 && { minHeight: numberOfLines * 24 },
        ]}
        placeholderTextColor={colors.neutral[500]}
        value={value}
        maxLength={maxLength}
        multiline={multiline}
        numberOfLines={numberOfLines}
        textAlignVertical={multiline ? 'top' : 'center'}
        {...(Platform.OS === 'android' ? { includeFontPadding: false } : {})}
        {...inputProps}
      />
      {(hint || showCharCount || error) && (
        <View style={styles.footer}>
          {error && (
            <Text style={[styles.error, { color: colors.error }]}>{error}</Text>
          )}
          {!error && hint && (
            <Text style={[styles.hint, { color: colors.text.tertiary }]}>
              {hint}
            </Text>
          )}
          {!error && !hint && <View />}
          {showCharCount && maxLength && (
            <Text style={[styles.charCount, { color: colors.text.tertiary }]}>
              {value?.length || 0}/{maxLength}
            </Text>
          )}
        </View>
      )}
    </View>
  );
};

export default FormField;
