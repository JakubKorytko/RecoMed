import type React from "react";
import type { TextStyle, ViewStyle } from "react-native";
import type { buttonSizes } from "./styles";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: keyof typeof buttonSizes;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export type { ButtonProps, ButtonVariant };
