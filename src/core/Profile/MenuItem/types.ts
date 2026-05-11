import type { Ionicons } from '@expo/vector-icons';
import type React from 'react';

interface MenuItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string;
  onPress: () => void;
  showArrow?: boolean;
  color?: string;
  rightElement?: React.ReactNode;
  wideLayout?: boolean;
}

export type { MenuItemProps };
