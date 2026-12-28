import { useRef } from 'react';
import { Platform } from 'react-native';
import type { TextInput } from 'react-native';

const CORRECTION_WINDOW_MS = 500;

// iOS may apply a pending autocorrection after the field was cleared, putting the sent text back.
function useStaleCorrectionGuard(onChangeMessage: (text: string) => void) {
  /* eslint-disable no-restricted-syntax -- Read by the next native event, before any render */
  const inputRef = useRef<TextInput>(null);
  const sentAtRef = useRef(0);
  /* eslint-enable no-restricted-syntax */

  const markSent = () => {
    sentAtRef.current = Date.now();
  };

  const changeText = (text: string) => {
    // The first typed character ends the guard, a correction brings the whole text at once.
    const isStale =
      Platform.OS === 'ios' &&
      text.length > 1 &&
      Date.now() - sentAtRef.current < CORRECTION_WINDOW_MS;
    if (isStale) {
      inputRef.current?.clear();
      return;
    }
    sentAtRef.current = 0;
    onChangeMessage(text);
  };

  return { inputRef, markSent, changeText };
}

export default useStaleCorrectionGuard;
