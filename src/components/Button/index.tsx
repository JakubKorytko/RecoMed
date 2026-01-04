import React from "react";
import { ActivityIndicator, Text, TouchableOpacity } from "react-native";
import { useTheme } from "@src/context/ThemeContext";
import styles, { getVariantStyles, buttonSizes } from "./styles";
import type { ButtonProps } from "./types";

const Button = ({
  title,
  onPress,
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  icon,
  iconPosition = "left",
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
    <TouchableOpacity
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
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={variantStyles.text.color} size="small" />
      ) : (
        <>
          {icon && iconPosition === "left" && icon}
          <Text
            style={[
              styles.text,
              { fontSize: sizeStyle.fontSize },
              variantStyles.text,
              icon && iconPosition === "left"
                ? styles.textWithLeftIcon
                : undefined,
              icon && iconPosition === "right"
                ? styles.textWithRightIcon
                : undefined,
              textStyle,
            ]}
          >
            {title}
          </Text>
          {icon && iconPosition === "right" && icon}
        </>
      )}
    </TouchableOpacity>
  );
};

export default Button;
