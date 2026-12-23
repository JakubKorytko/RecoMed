import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  scrollView: { flex: 1 },
  scrollContent: { paddingBottom: Sizes.spacing.xxxl },
  contentInner: { width: '100%' },
  contentInnerWide: {
    width: '100%',
    flex: 1,
    minHeight: 0,
    paddingHorizontal: Sizes.spacing.xxxl,
    paddingTop: Sizes.spacing.xl,
  },
  widePage: { flex: 1, minHeight: 0 },
  groupMessage: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
    paddingHorizontal: Sizes.spacing.lg,
  },
  wideShell: {
    flex: 1,
    width: '100%',
    maxWidth: 1200,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: Sizes.spacing.xxxl,
  },
  leftColumn: {
    width: 420,
    flexShrink: 0,
    minWidth: 0,
    minHeight: 0,
    alignSelf: 'stretch',
  },
  rightColumn: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
    maxWidth: 680,
    alignSelf: 'stretch',
  },
  rightScrollView: { flex: 1, minHeight: 0 },
  rightScrollContent: { flexGrow: 1, paddingBottom: Sizes.spacing.xxxl },
  footerWide: {
    ...Typography.body.sm,
    textAlign: 'center',
    marginTop: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.lg,
  },
});

export default styles;
