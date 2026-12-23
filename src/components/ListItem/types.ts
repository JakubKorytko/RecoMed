import type React from 'react';
import type { Ionicons } from '@expo/vector-icons';
import type { ViewStyle } from 'react-native';

interface ListItemProps {
  title: string;
  subtitle?: string;
  /** Replaces the icon, e.g. with a thumbnail. */
  leading?: React.ReactNode;
  icon?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  iconBackground?: string;
  onPress?: () => void;
  showChevron?: boolean;
  rightElement?: React.ReactNode;
  containerStyle?: ViewStyle;
  showBorder?: boolean;
}

export type { ListItemProps };
