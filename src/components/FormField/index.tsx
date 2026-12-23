import React, { useState } from 'react';
import { Platform, Text, TextInput, View } from 'react-native';
import Animated from 'react-native-reanimated';
import FieldError from '@components/FieldError';
import Interactive from '@components/Interactive';
import { useTheme } from '@src/context/ThemeContext';
import { FOCUS_TRANSITION } from '@src/theme/animations';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { AnimatedTextStyle } from '@src/theme/animations';
import type { FormFieldProps } from './types';

const COLOR_TRANSITION: AnimatedTextStyle = {
  transitionProperty: ['color'],
  transitionDuration: 180,
};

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

  const getBorderColor = (hovered: boolean) => {
    if (error) return colors.error;
    if (focused) return withAlpha(colors.primary[500], 'intense');
    return hovered
      ? withAlpha(colors.primary[500], 'medium')
      : colors.border.default;
  };

  // Counter warns near the limit and turns to error color at it.
  const getCountColor = (length: number) => {
    if (!maxLength) return colors.text.tertiary;
    if (length >= maxLength) return colors.error;
    return length >= maxLength * 0.9 ? colors.warning : colors.text.tertiary;
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={[styles.label, { color: colors.text.primary }]}>
        {label}
        {required && <Text style={styles.required}> *</Text>}
      </Text>
      {/* The wrapper only tracks hover, so Tab goes straight to the input. */}
      <Interactive pressedScale={1} tabIndex={-1}>
        {({ hovered }) => (
          <AnimatedTextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.background.secondary,
                borderColor: getBorderColor(hovered),
                color: colors.text.primary,
              },
              multiline && styles.textArea,
              multiline &&
                numberOfLines > 1 && { minHeight: numberOfLines * 24 },
              FOCUS_TRANSITION,
            ]}
            placeholderTextColor={colors.neutral[500]}
            value={value}
            maxLength={maxLength}
            multiline={multiline}
            numberOfLines={numberOfLines}
            textAlignVertical={multiline ? 'top' : 'center'}
            {...(Platform.OS === 'android'
              ? { includeFontPadding: false }
              : {})}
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
        )}
      </Interactive>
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
            <Animated.Text
              style={[
                styles.charCount,
                { color: getCountColor(value?.length ?? 0) },
                COLOR_TRANSITION,
              ]}
            >
              {value?.length || 0}/{maxLength}
            </Animated.Text>
          )}
        </View>
      )}
    </View>
  );
};

export default FormField;
