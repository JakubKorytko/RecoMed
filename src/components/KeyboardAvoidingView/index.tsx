import React from 'react';
import { KeyboardAvoidingView as KeyboardAvoidingViewNative } from 'react-native-keyboard-controller';
import { Platform, View } from 'react-native';
import { keyboardAvoidingBehavior } from './helpers';
import type { StyleProp, ViewStyle } from 'react-native';

type FormKeyboardRootProps = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

/**
 * Form screens with a sticky footer: iOS uses padding-based avoidance; Android relies
 * on resize only (see app.json) so we do not stack padding on top and flicker.
 */
function FormKeyboardRoot({ children, style }: FormKeyboardRootProps) {
  if (Platform.OS === 'android') {
    return <View style={style}>{children}</View>;
  }

  return (
    <KeyboardAvoidingViewNative
      style={style}
      behavior={keyboardAvoidingBehavior}
    >
      {children}
    </KeyboardAvoidingViewNative>
  );
}

export default FormKeyboardRoot;

export * from './helpers';
