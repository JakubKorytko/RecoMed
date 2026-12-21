import { Platform } from 'react-native';
import type {
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from 'react-native';

type KeyEvent = NativeSyntheticEvent<TextInputKeyPressEventData>;

// Web only: Enter submits, Shift+Enter keeps the default new line.
function submitOnEnter(event: KeyEvent, onSubmit: () => void) {
  if (Platform.OS !== 'web') return;

  const key = event.nativeEvent as TextInputKeyPressEventData & {
    shiftKey?: boolean;
    isComposing?: boolean;
  };

  if (key.key !== 'Enter' || key.shiftKey || key.isComposing) return;

  event.preventDefault();
  onSubmit();
}

export default submitOnEnter;
