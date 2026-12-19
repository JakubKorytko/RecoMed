import React, { useState } from 'react';
import { Platform, Text, TextInput, View } from 'react-native';
import Animated from 'react-native-reanimated';
import FieldError from '@components/FieldError';
import { useTheme } from '@src/context/ThemeContext';
import { FOCUS_TRANSITION } from '@src/theme/animations';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { FormFieldProps } from './types';

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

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
  onFocus,
  onBlur,
  ...inputProps
}: FormFieldProps) => {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);

  const getBorderColor = () => {
    if (error) return colors.error;
    return focused
      ? withAlpha(colors.primary[500], 'intense')
      : colors.border.default;
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={[styles.label, { color: colors.text.primary }]}>
        {label}
        {required && <Text style={styles.required}> *</Text>}
      </Text>
      <AnimatedTextInput
        style={[
          styles.input,
          {
            backgroundColor: colors.background.secondary,
            borderColor: getBorderColor(),
            color: colors.text.primary,
          },
          multiline && styles.textArea,
          multiline && numberOfLines > 1 && { minHeight: numberOfLines * 24 },
          FOCUS_TRANSITION,
        ]}
        placeholderTextColor={colors.neutral[500]}
        value={value}
        maxLength={maxLength}
        multiline={multiline}
        numberOfLines={numberOfLines}
        textAlignVertical={multiline ? 'top' : 'center'}
        {...(Platform.OS === 'android' ? { includeFontPadding: false } : {})}
        {...inputProps}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
      />
      {(hint || showCharCount || error) && (
        <View style={styles.footer}>
          {error ? <FieldError message={error} /> : null}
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
