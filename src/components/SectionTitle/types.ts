import type { ViewStyle } from "react-native";

interface SectionTitleProps {
  title: string;
  actionText?: string;
  onAction?: () => void;
  containerStyle?: ViewStyle;
}

export type { SectionTitleProps };
