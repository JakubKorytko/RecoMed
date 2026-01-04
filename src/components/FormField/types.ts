import type { TextInputProps, ViewStyle } from "react-native";

interface FormFieldProps extends Omit<TextInputProps, "style"> {
  label: string;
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
