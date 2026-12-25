import type React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import type { AnimatedStyle } from 'react-native-reanimated';

type FabProps = {
  label: string;
  onPress: () => void;
  children: React.ReactNode;
  animatedStyle?: AnimatedStyle<StyleProp<ViewStyle>>;
};

export type { FabProps };
