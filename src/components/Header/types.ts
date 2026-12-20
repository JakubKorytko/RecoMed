import type { Ionicons } from '@expo/vector-icons';

interface HeaderAction {
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  label?: string;
  badge?: number;
}

interface HeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: HeaderAction;
  rightActions?: HeaderAction[];
  transparent?: boolean;
}

export type { HeaderAction, HeaderProps };
