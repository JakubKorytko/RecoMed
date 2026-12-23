import type React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

type RevealProps = {
  index: number;
  play: boolean;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
};

export type { RevealProps };
