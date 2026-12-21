import { Platform } from 'react-native';
import { useKeyboardState } from 'react-native-keyboard-controller';
import useKeyboardStickyOffset from '@src/utils/useKeyboardStickyOffset';

// iOS lifts the composer over the list with a translate, so the list needs matching bottom room.
function useKeyboardListInset(aboveTabBar: boolean) {
  const keyboardHeight = useKeyboardState((state) => state.height);
  const offset = useKeyboardStickyOffset({ aboveTabBar });

  if (Platform.OS !== 'ios') return 0;

  return Math.max(0, keyboardHeight - offset.opened);
}

export default useKeyboardListInset;
