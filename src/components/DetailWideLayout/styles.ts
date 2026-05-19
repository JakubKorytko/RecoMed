import { Platform, StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';

const THREAD_SCROLL_PADDING = Sizes.spacing.md;

const DETAILS_PANE_WIDTH = 520;
const DETAILS_PANE_MIN_WIDTH = 360;
const THREAD_PANE_MIN_WIDTH = 480;

const styles = StyleSheet.create({
  centerHost: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-start',
    minHeight: 0,
    minWidth: 0,
    overflow: 'hidden',
  },
  shell: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: Sizes.spacing.xxxl,
    paddingHorizontal: Sizes.spacing.xxxl,
    paddingTop: Sizes.spacing.xl,
    paddingBottom: Sizes.spacing.xxl,
    width: '100%',
    maxWidth: 1920,
    minHeight: 0,
    minWidth: 0,
    overflow: 'hidden',
  },
  detailsPane: {
    width: DETAILS_PANE_WIDTH,
    maxWidth: DETAILS_PANE_WIDTH,
    minWidth: DETAILS_PANE_MIN_WIDTH,
    flexGrow: 0,
    flexShrink: 1,
    flexBasis: DETAILS_PANE_WIDTH,
    minHeight: 0,
    overflow: 'hidden',
  },
  detailsScroll: {
    flex: 1,
    minHeight: 0,
  },
  detailsScrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
    gap: Sizes.spacing.lg,
  },
  threadPane: {
    flexGrow: 1,
    flexShrink: 2,
    flexBasis: 0,
    minWidth: THREAD_PANE_MIN_WIDTH,
    minHeight: 0,
    overflow: 'hidden',
  },
  threadCard: {
    flex: 1,
    minHeight: 0,
    minWidth: 0,
    borderRadius: Sizes.borderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
  },
  threadBody: {
    flex: 1,
    minHeight: 0,
    minWidth: 0,
  },
  threadScrollHost: {
    flex: 1,
    minHeight: 0,
    minWidth: 0,
    overflow: 'hidden',
    ...(Platform.OS === 'web' ? { width: '100%' as const } : null),
  },
  threadScroll: {
    flex: 1,
    minHeight: 0,
    minWidth: 0,
    ...(Platform.OS === 'web'
      ? { overflowX: 'hidden' as const, overflowY: 'auto' as const }
      : null),
  },
  threadScrollContent: {
    alignItems: 'stretch',
    padding: THREAD_SCROLL_PADDING,
    paddingBottom: Sizes.spacing.lg,
  },
  threadContent: {
    alignSelf: 'stretch',
    minWidth: 0,
  },
  threadComposer: {
    flexShrink: 0,
    borderTopWidth: 1,
  },
});

export {
  DETAILS_PANE_MIN_WIDTH,
  DETAILS_PANE_WIDTH,
  THREAD_PANE_MIN_WIDTH,
  THREAD_SCROLL_PADDING,
};
export default styles;
