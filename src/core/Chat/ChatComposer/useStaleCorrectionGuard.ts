import { useRef } from 'react';
import { Platform } from 'react-native';
import type { TextInput } from 'react-native';

const CORRECTION_WINDOW_MS = 500;

// iOS may apply a pending autocorrection after the field was cleared, putting the sent text back.
function useStaleCorrectionGuard(
  message: string,
  onChangeMessage: (text: string) => void,
) {
  /* eslint-disable no-restricted-syntax -- Read by the next native event, before any render */
  const inputRef = useRef<TextInput>(null);
  const sentAtRef = useRef(0);
  /* eslint-enable no-restricted-syntax */

  const markSent = () => {
    sentAtRef.current = Date.now();
  };

  const changeText = (text: string) => {
    // Typing adds one character at a time to an empty field, a correction brings the whole text.
    const isStale =
      Platform.OS === 'ios' &&
      !message &&
      text.length > 1 &&
      Date.now() - sentAtRef.current < CORRECTION_WINDOW_MS;
    if (isStale) {
      inputRef.current?.clear();
      return;
    }
    onChangeMessage(text);
  };

  return { inputRef, markSent, changeText };
}

export default useStaleCorrectionGuard;
