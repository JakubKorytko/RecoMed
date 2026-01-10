import type { ViewStyle } from 'react-native';

interface ChipSelectorProps {
  options: string[];
  selected: string[];
  onToggle: (option: string) => void;
  showCheckmark?: boolean;
  prefix?: string;
  containerStyle?: ViewStyle;
}

export type { ChipSelectorProps };
