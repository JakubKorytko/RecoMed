import type { Ref } from 'react';
import type React from 'react';
import type { KeyboardAwareScrollViewProps as RNKeyboardAwareScrollViewProps } from 'react-native-keyboard-controller';
import type {
  ScrollBarConfig,
  ScrollViewRef,
} from '@components/ScrollView/types';
import type { StyleProp, ViewStyle } from 'react-native';

type KeyboardAwareScrollViewProps = Omit<
  RNKeyboardAwareScrollViewProps,
  | 'ref'
  | 'disableScrollOnKeyboardHide'
  | 'extraKeyboardSpace'
  | 'enabled'
  | 'ScrollViewComponent'
> &
  ScrollBarConfig & {
    ref?: Ref<ScrollViewRef>;
  };

type FormKeyboardRootProps = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

export type { KeyboardAwareScrollViewProps, FormKeyboardRootProps };
