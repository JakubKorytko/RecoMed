import {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

const SCROLL_STEP = 8;
const HIDE_AFTER = 80;
const HIDDEN_OFFSET = 90;

/** Slides an element away while scrolling down and brings it back on scroll up. */
function useHideOnScroll() {
  const lastY = useSharedValue(0);
  const hidden = useSharedValue(0);

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = Math.max(0, event.nativeEvent.contentOffset.y);
    const delta = y - lastY.value;
    if (Math.abs(delta) < SCROLL_STEP) return;
    hidden.value = delta > 0 && y > HIDE_AFTER ? 1 : 0;
    lastY.value = y;
  };

  const style = useAnimatedStyle(() => ({
    opacity: withTiming(hidden.value ? 0 : 1, { duration: 180 }),
    transform: [
      {
        translateY: withTiming(hidden.value ? HIDDEN_OFFSET : 0, {
          duration: 180,
        }),
      },
    ],
  }));

  return { onScroll, style };
}

export default useHideOnScroll;
