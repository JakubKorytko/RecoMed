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
  wideView: { flex: 1 },
  wideShell: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    gap: Sizes.spacing.xl,
    width: '100%',
    maxWidth: 1440,
    alignSelf: 'center',
  },
  wideLeftColumn: {
    flexGrow: 1.6,
    flexShrink: 1,
    flexBasis: 560,
    minWidth: 520,
  },
  wideSummaryCard: {
    width: '100%',
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.md,
  },
  wideRightColumn: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 360,
    minWidth: 360,
    alignSelf: 'flex-start',
  },
  wideRightFixed: { gap: Sizes.spacing.md },
  wideRightListScroll: { flex: 1, minHeight: 0 },
  wideRightListScrollContent: { paddingBottom: Sizes.spacing.xxxl },
  errorContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText: {
    ...Typography.body.md,
    textAlign: 'center',
    marginTop: Sizes.spacing.md,
  },
});

export default styles;
