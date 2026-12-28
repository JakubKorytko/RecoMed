import React from 'react';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import type { FormKeyboardRootProps } from './types';

// A modal is its own window, which Android does not resize for the keyboard.
function ModalKeyboardRoot({ children, style }: FormKeyboardRootProps) {
  return (
    <KeyboardAvoidingView style={style} behavior="padding">
      {children}
    </KeyboardAvoidingView>
  );
}

export default ModalKeyboardRoot;
