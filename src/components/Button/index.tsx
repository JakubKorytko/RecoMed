import React from 'react';
import { ActivityIndicator, Text } from 'react-native';
import Interactive from '@components/Interactive';
import { useTheme } from '@src/context/ThemeContext';
import styles, {
  buttonSizes,
  getHoverBackground,
  getVariantStyles,
} from './styles';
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
      hoverStyle={{
        backgroundColor: getHoverBackground({
          variant,
          colors,
          borderColor: style?.borderColor,
        }),
      }}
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
