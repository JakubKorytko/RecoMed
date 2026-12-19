import type React from 'react';
import type { Ionicons } from '@expo/vector-icons';
import type { ViewStyle } from 'react-native';

type InfoBannerVariant = 'info' | 'warning' | 'error' | 'success';

interface InfoBannerProps {
  title: string;
  message?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  variant?: InfoBannerVariant;
  actionLabel?: string;
  onAction?: () => void;
  rightElement?: React.ReactNode;
  muted?: boolean;
  plain?: boolean;
  containerStyle?: ViewStyle;
}

export type { InfoBannerProps, InfoBannerVariant };
