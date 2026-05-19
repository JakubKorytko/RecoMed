import React from 'react';
import { KeyboardAvoidingView as KeyboardAvoidingViewNative } from 'react-native-keyboard-controller';
import { Platform, View } from 'react-native';
import type { FormKeyboardRootProps } from './types';

/**
 * Form screens with a sticky footer: iOS uses padding-based avoidance; Android relies
 * on resize only (see app.json) so we do not stack padding on top and flicker.
 */
function FormKeyboardRoot({ children, style }: FormKeyboardRootProps) {
  if (Platform.OS === 'android') {
    return <View style={style}>{children}</View>;
  }

  return (
    <KeyboardAvoidingViewNative style={style} behavior="padding">
      {children}
    </KeyboardAvoidingViewNative>
  );
}

export default FormKeyboardRoot;
