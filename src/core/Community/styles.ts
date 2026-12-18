import { StyleSheet } from 'react-native';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import { fabBaseStyle } from '#app/shared/fabStyles';
import withAlpha from '@src/theme/withAlpha';

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
  },
  searchContainer: {
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.md,
    paddingBottom: Sizes.spacing.sm,
  },
  section: {
    marginBottom: Sizes.spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.md,
  },
  sectionHeaderWide: {
    paddingHorizontal: 0,
  },
  sectionTitle: {
    ...Typography.title.lg,
    color: Colors.text.primary,
  },
  seeAllText: {
    ...Typography.label.md,
    color: Colors.primary[500],
  },
  physiciansScroll: {
    paddingHorizontal: Sizes.spacing.lg,
  },
  physiciansScrollWide: {
    paddingHorizontal: 0,
  },
  groupMessage: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
    paddingHorizontal: Sizes.spacing.lg,
  },
  wideShell: {
    flex: 1,
    width: '100%',
    maxWidth: 1320,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'stretch',
    minHeight: 0,
    paddingHorizontal: Sizes.spacing.xxxl,
    paddingTop: Sizes.spacing.xl,
    gap: Sizes.spacing.xxxl,
  },
  wideSidebar: {
    width: 360,
    flexShrink: 0,
    gap: Sizes.spacing.md,
    alignSelf: 'flex-start',
  },
  searchContainerWide: {
    paddingVertical: Sizes.spacing.sm,
  },
  sectionWide: {
    marginBottom: Sizes.spacing.lg,
  },
  physiciansCtaContainer: {
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.md,
    paddingBottom: Sizes.spacing.sm,
  },
  physiciansCtaContainerWide: {
    paddingHorizontal: 0,
    width: '100%',
    marginTop: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.sm,
  },
  wideScrollView: {
    flex: 1,
    minHeight: 0,
  },
  wideScrollContent: {
    maxWidth: 820,
    paddingBottom: Sizes.spacing.xxxl,
  },
  compactRoot: {
    flex: 1,
    minHeight: 0,
  },
  fab: {
    ...fabBaseStyle,
    boxShadow: `0px 4px 8px 0px ${withAlpha(Colors.primary[500], 'intense')}`,
  },
  fabInner: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  wideScrollWrap: {
    flex: 1,
    minHeight: 0,
  },
  fabWide: {
    left: Sizes.spacing.xxxl,
    right: 'auto',
  },
});

export default styles;
