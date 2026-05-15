/** Space to keep between the caret and the keyboard when a form footer sits below the scroll area. */
const FORM_KEYBOARD_BOTTOM_OFFSET = 88;

/** Works with android.softwareKeyboardLayoutMode "resize" (see app.json). */
const keyboardAvoidingBehavior = 'padding' as const;

export { FORM_KEYBOARD_BOTTOM_OFFSET, keyboardAvoidingBehavior };

export {
  KeyboardAvoidingView,
  KeyboardAwareScrollView,
  KeyboardStickyView,
  KeyboardProvider,
} from 'react-native-keyboard-controller';
