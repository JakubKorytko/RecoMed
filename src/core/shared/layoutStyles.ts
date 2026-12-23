import { Platform, StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';

const webWordBreak =
  Platform.OS === 'web'
    ? ({
        overflowWrap: 'break-word' as const,
        wordBreak: 'break-word' as const,
      } as const)
    : null;

const layoutStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Sizes.spacing.lg,
  },
  scrollContentWide: {
    alignItems: 'center',
    paddingHorizontal: Sizes.spacing.xxxl,
    paddingTop: Sizes.spacing.xl,
  },
  content: {
    width: '100%',
  },
  contentWide: {
    maxWidth: 760,
  },
  /** Flex child in a row/scroll pane - allows shrink + full-width wrap. */
  constrainedBlock: {
    alignSelf: 'stretch',
    minWidth: 0,
    maxWidth: '100%',
    width: '100%',
  },
  bodyTextWrap: {
    flexShrink: 1,
    minWidth: 0,
    alignSelf: 'stretch',
    ...webWordBreak,
  },
});

export default layoutStyles;
