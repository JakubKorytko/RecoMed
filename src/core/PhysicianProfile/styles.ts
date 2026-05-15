import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollView: { flex: 1 },
  scrollContent: { padding: Sizes.spacing.lg },
  scrollContentWide: {
    padding: Sizes.spacing.xl,
    paddingBottom: Sizes.spacing.xxl,
  },
  wideView: { flex: 1, minHeight: 0 },
  wideShell: {
    flex: 1,
    minHeight: 0,
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: Sizes.spacing.xl,
    width: '100%',
    maxWidth: 1440,
    alignSelf: 'center',
    paddingHorizontal: Sizes.spacing.xl,
    paddingTop: Sizes.spacing.xl,
    paddingBottom: Sizes.spacing.xxl,
  },
  wideLeftColumn: {
    flexBasis: 420,
    flexGrow: 0,
    flexShrink: 0,
    alignSelf: 'flex-start',
  },
  wideSummaryCard: {
    width: '100%',
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    overflow: 'hidden',
    padding: Sizes.spacing.md,
  },
  wideRightColumn: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
    gap: Sizes.spacing.md,
  },
  wideRightFixed: { gap: Sizes.spacing.md },
  wideRightListScroll: {
    flex: 1,
    minHeight: 0,
    alignSelf: 'stretch',
  },
  wideRightListScrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
    paddingHorizontal: Sizes.spacing.md,
  },
  errorContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText: {
    ...Typography.body.md,
    textAlign: 'center',
    marginTop: Sizes.spacing.md,
  },
});

export default styles;
