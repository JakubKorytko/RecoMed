import { Platform } from 'react-native';
import Typography from '@src/theme/typography';
import type { TextStyle } from 'react-native';

/** Shared height for single-line inputs beside buttons (age, gender row). */
const FORM_CONTROL_HEIGHT = 48;

type TextVariant = 'body.md' | 'label.md';

const variantStyles = {
  'body.md': Typography.body.md,
  'label.md': Typography.label.md,
} as const;

/**
 * TextInput typography without Android lineHeight padding blow-up.
 * Use textAlignVertical on the TextInput (center for single-line).
 */
function singleLineTextInputStyle(variant: TextVariant = 'body.md'): TextStyle {
  const { fontFamily, fontSize, fontWeight, letterSpacing, lineHeight } =
    variantStyles[variant];

  return {
    fontFamily,
    fontSize,
    fontWeight,
    letterSpacing,
    ...(Platform.OS === 'ios' ? { lineHeight } : {}),
  };
}

export { FORM_CONTROL_HEIGHT, singleLineTextInputStyle };
