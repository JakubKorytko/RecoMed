import type React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

type InteractiveState = { hovered: boolean };

type InteractiveProps = {
  children: React.ReactNode | ((state: InteractiveState) => React.ReactNode);
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  hoverStyle?: ViewStyle;
  pressedScale?: number;
  hoverLift?: number;
  hoverScale?: number;
  disabled?: boolean;
  accessibilityLabel?: string;
  accessibilityRole?: 'button';
  tabIndex?: 0 | -1;
};

export type { InteractiveProps, InteractiveState };
