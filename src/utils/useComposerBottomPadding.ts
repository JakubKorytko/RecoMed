import { Platform } from 'react-native';
import { useKeyboardState } from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Sizes from '@src/theme/sizes';

type EdgePaddingOptions = {
  spacing?: number;
};

type ComposerBottomPaddingOptions = EdgePaddingOptions & {
  /** Composers above the persistent tab bar should not repeat the system bottom inset. */
  aboveTabBar?: boolean;
};

/**
 * Top padding for stack headers. Root SafeAreaView already insets the status bar.
 */
function useHeaderTopPadding(options: EdgePaddingOptions = {}) {
  const { spacing = Sizes.spacing.sm } = options;
  return spacing;
}

/**
 * Bottom padding for sticky composers. Root SafeAreaView already insets the app;
 * inputs stacked above the tab bar only need a small gap, not insets.bottom again.
 */
function useComposerBottomPadding(options: ComposerBottomPaddingOptions = {}) {
  const { aboveTabBar = true, spacing = Sizes.spacing.sm } = options;
  const insets = useSafeAreaInsets();
  const isKeyboardVisible = useKeyboardState((state) => state.isVisible);

  if (isKeyboardVisible) {
    return spacing;
  }

  if (aboveTabBar) {
    return spacing;
  }

  const bottomInset =
    Platform.OS === 'android'
      ? Math.min(insets.bottom, Sizes.spacing.md)
      : insets.bottom;

  return bottomInset + spacing;
}

/** Bottom padding inside sticky submit/save footers (above tab bar). */
function useStickyFooterBottomPadding() {
  return useComposerBottomPadding({ spacing: Sizes.spacing.md });
}

/** ScrollView padding so content clears a sticky footer (no system bottom inset). */
const STICKY_FOOTER_SCROLL_CLEARANCE = 100;

export default useComposerBottomPadding;
export {
  STICKY_FOOTER_SCROLL_CLEARANCE,
  useHeaderTopPadding,
  useStickyFooterBottomPadding,
};
