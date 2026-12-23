import { Platform } from 'react-native';
import { useKeyboardState } from 'react-native-keyboard-controller';
import useKeyboardStickyOffset from '@src/utils/useKeyboardStickyOffset';

// The keyboard pushes the text box up over the messages, so add space below them to keep the last one visible.
function useKeyboardListInset(aboveTabBar: boolean) {
  const keyboardHeight = useKeyboardState((state) => state.height);
  const offset = useKeyboardStickyOffset({ aboveTabBar });

  if (Platform.OS === 'web') return 0;

  return Math.max(0, keyboardHeight - offset.opened);
}

export default useKeyboardListInset;
