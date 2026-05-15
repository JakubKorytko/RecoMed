import { usePathname } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import Sizes from '@src/theme/sizes';

/** Compact tab bar body height (excludes system bottom inset). */
const PERSISTENT_TAB_BAR_CONTENT_HEIGHT =
  Sizes.spacing.sm * 2 + Sizes.spacing.xs * 2 + 32 + 2 + 14;

type KeyboardStickyOffsetOptions = {
  /** Sticky footer sits above the persistent tab bar on narrow layouts. */
  aboveTabBar?: boolean;
};

/**
 * Extra translateY for KeyboardStickyView. Composers already sit above the tab bar
 * in layout; when the keyboard is open, nudge up if the tab bar remains visible.
 */
function useKeyboardStickyOffset(options: KeyboardStickyOffsetOptions = {}) {
  const { aboveTabBar = true } = options;
  const insets = useSafeAreaInsets();
  const { isWide } = useResponsiveLayout();
  const pathname = usePathname();
  const isFullScreenModal =
    pathname.endsWith('/new') || pathname.includes('/auth/');

  if (!aboveTabBar || isWide || isFullScreenModal) {
    return { closed: 0, opened: 0 };
  }

  return {
    closed: 0,
    opened: PERSISTENT_TAB_BAR_CONTENT_HEIGHT + insets.bottom,
  };
}

export default useKeyboardStickyOffset;
export { PERSISTENT_TAB_BAR_CONTENT_HEIGHT };
