import type { ViewStyle } from 'react-native';

interface ChipSelectorProps {
  options: string[];
  selected: string[];
  onToggle: (option: string) => void;
  showCheckmark?: boolean;
  prefix?: string;
  // Once this many are selected the others are disabled.
  maxSelected?: number;
  containerStyle?: ViewStyle;
}

export type { ChipSelectorProps };
