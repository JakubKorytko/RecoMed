import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  embeddedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.md,
    paddingBottom: Sizes.spacing.sm,
    borderBottomWidth: 1,
  },
  embeddedTitle: {
    fontSize: 18,
    fontFamily: fonts.bold,
  },
  wideCenter: {
    width: '100%',
    maxWidth: 1040,
    alignSelf: 'center',
  },
  wideTopSection: {
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.md,
  },
  wideBannerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.md,
    alignItems: 'stretch',
  },
  wideBannerItem: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 320,
    minWidth: 280,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.lg,
  },
  scrollContentEmbedded: {
    paddingTop: Sizes.spacing.md,
  },
  instructionsCard: {
    marginBottom: Sizes.spacing.lg,
  },
  instructionsCardWide: {
    marginBottom: 0,
    width: '100%',
    height: '100%',
  },
  checkButton: {
    marginBottom: Sizes.spacing.xl,
  },
  checkButtonWide: {
    alignSelf: 'flex-start',
  },
  importantInfo: {
    marginTop: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.lg,
  },
  quickCheckCard: {
    marginBottom: Sizes.spacing.lg,
  },
  disclaimerCard: {
    marginTop: Sizes.spacing.lg,
  },
  disclaimerCardWide: {
    marginTop: 0,
    width: '100%',
    height: '100%',
  },
});

export default styles;
