import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import type { APIStatusValue } from '@api';

type ApiStatusViewProps = {
  status: APIStatusValue;
  children?: ReactNode;
  placeholderItemStyle?: StyleProp<ViewStyle>;
  placeholderContainerStyle?: StyleProp<ViewStyle>;
  placeholderListStyle?: StyleProp<ViewStyle>;
  placeholderCount?: number;
  placeholderGap?: number;
  placeholderBarColor?: string;
  placeholderSpecificStyles?: Record<number, StyleProp<ViewStyle>>;
  viewStyle?: StyleProp<ViewStyle>;
  onRetry?: () => void;
};

export type { ApiStatusViewProps };
