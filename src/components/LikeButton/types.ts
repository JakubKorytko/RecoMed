import type { StyleProp, TextStyle, ViewStyle } from 'react-native';

type LikeButtonProps = {
  liked: boolean;
  count: number;
  onPress: () => void;
  iconSize: number;
  idleIconColor: string;
  idleTextColor: string;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

export type { LikeButtonProps };
