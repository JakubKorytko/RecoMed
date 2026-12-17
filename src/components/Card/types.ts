import type React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import type { ThemeColors } from '@src/theme/colors';

type CardVariant = 'default' | 'elevated' | 'outlined' | 'flat';
type CardVariantStyleArgs = {
  colors: ThemeColors;
  variant: CardVariant;
};

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  variant?: CardVariant;
}

export type { CardProps, CardVariant, CardVariantStyleArgs };
