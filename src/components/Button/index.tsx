import React from 'react';
import { ActivityIndicator, Text } from 'react-native';
import Interactive from '@components/Interactive';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles, { getVariantStyles, buttonSizes } from './styles';
import type { ViewStyle } from 'react-native';
import type { ButtonProps } from './types';

const Button = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  style,
  textStyle,
}: ButtonProps) => {
  const { colors } = useTheme();
  const sizeStyle = buttonSizes[size];

  const variantStyles = getVariantStyles({
    colors,
    variant,
    disabled,
  });

  const outlineTint =
    style?.borderColor ?? (variant === 'outline' ? colors.primary[500] : null);
  let hoverStyle: ViewStyle = { backgroundColor: colors.primary[400] };
  if (variant === 'secondary') {
    hoverStyle = { backgroundColor: colors.secondary[400] };
  }
  if (variant === 'ghost') {
    hoverStyle = { backgroundColor: withAlpha(colors.primary[500], 'subtle') };
  }
  if (typeof outlineTint === 'string') {
    hoverStyle = { backgroundColor: withAlpha(outlineTint, 'soft') };
  }

  return (
    <Interactive
      style={[
        styles.button,
        {
          paddingHorizontal: sizeStyle.paddingHorizontal,
          paddingVertical: sizeStyle.paddingVertical,
        },
        variantStyles.container,
        fullWidth && styles.fullWidth,
        style,
      ]}
      hoverStyle={hoverStyle}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator color={variantStyles.text.color} size="small" />
      ) : (
        <>
          {icon && iconPosition === 'left' && icon}
          <Text
            style={[
              styles.text,
              { fontSize: sizeStyle.fontSize },
              variantStyles.text,
              icon && iconPosition === 'left'
                ? styles.textWithLeftIcon
                : undefined,
              icon && iconPosition === 'right'
                ? styles.textWithRightIcon
                : undefined,
              textStyle,
            ]}
          >
            {title}
          </Text>
          {icon && iconPosition === 'right' && icon}
        </>
      )}
    </Interactive>
  );
};

export default Button;
