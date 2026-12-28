import React, { useState } from 'react';
import { Platform, Text, TextInput, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import FieldError from '@components/FieldError';
import Interactive from '@components/Interactive';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import { FOCUS_TRANSITION } from '@src/theme/animations';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { AnimatedTextStyle } from '@src/theme/animations';
import type { FormFieldProps } from './types';

const COLOR_TRANSITION: AnimatedTextStyle = {
  transitionProperty: ['color'],
  transitionDuration: '180ms',
};

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

const FormField = ({
  label,
  inputRef,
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
  secureTextEntry = false,
  ...inputProps
}: FormFieldProps) => {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const { content } = useContent();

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
      <View>
        {/* The wrapper is only for hover, so Tab skips it. */}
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
                secureTextEntry && styles.secureInput,
                multiline &&
                  numberOfLines > 1 && { minHeight: numberOfLines * 24 },
                FOCUS_TRANSITION,
              ]}
              placeholderTextColor={colors.neutral[500]}
              ref={inputRef}
              value={value}
              maxLength={maxLength}
              multiline={multiline}
              numberOfLines={numberOfLines}
              textAlignVertical={multiline ? 'top' : 'center'}
              {...(Platform.OS === 'android'
                ? { includeFontPadding: false }
                : {})}
              {...inputProps}
              // Shown text must not be corrected or capitalised by the keyboard.
              {...(secureTextEntry
                ? {
                    secureTextEntry: !revealed,
                    autoCapitalize: 'none' as const,
                    autoCorrect: false,
                  }
                : {})}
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
        {secureTextEntry ? (
          <Interactive
            style={styles.reveal}
            onPress={() => setRevealed((shown) => !shown)}
            accessibilityRole="button"
            accessibilityLabel={content(
              revealed ? 'common.hidePassword' : 'common.showPassword',
            )}
          >
            <Ionicons
              name={revealed ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={colors.text.secondary}
            />
          </Interactive>
        ) : null}
      </View>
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
