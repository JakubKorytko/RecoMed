import type { ThemeColors } from '@src/theme/colors';
import type React from 'react';
import type { TextStyle, ViewStyle } from 'react-native';
import type { buttonSizes } from './styles';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonIconPosition = 'left' | 'right';
type ButtonVariantStyleArgs = {
  disabled: boolean;
  colors: ThemeColors;
  variant: ButtonProps['variant'];
};

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: keyof typeof buttonSizes;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: ButtonIconPosition;
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export type {
  ButtonIconPosition,
  ButtonProps,
  ButtonVariant,
  ButtonVariantStyleArgs,
};
