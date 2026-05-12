import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
  },
  scrollContentWide: {
    flex: 1,
    minHeight: '100%',
  },
  wideView: {
    flex: 1,
    minHeight: 0,
  },
  wideShell: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: Sizes.spacing.xl,
    width: '100%',
    maxWidth: 1440,
    alignSelf: 'center',
    paddingHorizontal: Sizes.spacing.xl,
    paddingTop: Sizes.spacing.xl,
    flex: 1,
    minHeight: 0,
  },
  wideLeftColumn: {
    flexBasis: 420,
    flexGrow: 0,
    flexShrink: 0,
    alignSelf: 'flex-start',
  },
  wideSummaryCard: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.xl,
    overflow: 'hidden',
  },
  wideRightColumn: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
  },
  wideRightFixed: {
    gap: Sizes.spacing.md,
  },
  wideRightListScroll: {
    flex: 1,
    minHeight: 0,
    alignSelf: 'stretch',
  },
  wideRightListScrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    ...Typography.title.md,
    marginTop: Sizes.spacing.md,
  },
});

export default styles;
