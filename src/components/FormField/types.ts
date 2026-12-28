import type { Ref } from 'react';
import type { TextInput, TextInputProps, ViewStyle } from 'react-native';

interface FormFieldProps extends Omit<TextInputProps, 'style'> {
  label: string;
  inputRef?: Ref<TextInput>;
  required?: boolean;
  error?: string;
  hint?: string;
  maxLength?: number;
  showCharCount?: boolean;
  containerStyle?: ViewStyle;
  multiline?: boolean;
  numberOfLines?: number;
}

export type { FormFieldProps };
