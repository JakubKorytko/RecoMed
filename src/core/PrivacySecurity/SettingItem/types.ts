import type React from 'react';
import type { Ionicons } from '@expo/vector-icons';

type SettingItemProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  description?: string;
  value?: string;
  onPress?: () => void;
  showArrow?: boolean;
  rightElement?: React.ReactNode;
  color?: string;
};

export type { SettingItemProps };
