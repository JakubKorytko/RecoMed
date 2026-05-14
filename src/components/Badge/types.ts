import type React from 'react';
import type { ViewStyle } from 'react-native';
import type { badgeSizes } from '@components/Badge/styles';

type BadgeVariant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'error'
  | 'neutral'
  | 'info';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  size?: keyof typeof badgeSizes;
  style?: ViewStyle;
  icon?: React.ReactNode;
}

type BadgeVariantColor = {
  bg: string;
  text: string;
};

type BadgeVariantColors = Record<BadgeVariant, BadgeVariantColor>;

export type { BadgeProps, BadgeVariant, BadgeVariantColor, BadgeVariantColors };
