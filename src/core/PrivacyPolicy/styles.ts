import { StyleSheet } from 'react-native';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import withAlpha from '@src/theme/withAlpha';

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.xxxl,
  },
  widePage: {
    flex: 1,
  },
  wideBody: {
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.lg,
    flex: 1,
  },
  wideLayout: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: Sizes.spacing.xl,
    flex: 1,
    minHeight: 0,
  },
  wideSidebar: {
    flexBasis: 360,
    flexGrow: 0,
    flexShrink: 0,
    gap: Sizes.spacing.lg,
    alignSelf: 'flex-start',
  },
  wideMainScroll: {
    flexShrink: 1,
    minHeight: 0,
    alignSelf: 'stretch',
  },
  wideMainScrollContent: {
    paddingBottom: Sizes.spacing.lg,
  },
  wideTop: {
    gap: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.lg,
  },
  wideMain: {
    width: '100%',
    minWidth: 0,
    maxWidth: 880,
    alignSelf: 'center',
  },
  lastUpdated: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
    marginBottom: Sizes.spacing.lg,
  },
  lastUpdatedText: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
  },
  sidebarDivider: {
    height: 1,
    marginVertical: Sizes.spacing.lg,
  },
  introCard: {
    marginBottom: Sizes.spacing.lg,
    backgroundColor: withAlpha(Colors.primary[500], 'subtle'),
    borderColor: withAlpha(Colors.primary[500], 'strong'),
    borderWidth: 1,
  },
  introText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    lineHeight: 22,
  },
  policyCard: {
    marginBottom: Sizes.spacing.md,
  },
  policyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Sizes.spacing.md,
  },
  policyIcon: {
    width: 36,
    height: 36,
    borderRadius: Sizes.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Sizes.spacing.md,
  },
  policyTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
  },
  policyContent: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    lineHeight: 22,
  },
  contactCard: {
    marginTop: Sizes.spacing.md,
    backgroundColor: Colors.background.secondary,
  },
  contactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.sm,
  },
  contactTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
  },
  contactText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    marginBottom: Sizes.spacing.md,
  },
  contactInfo: {
    gap: Sizes.spacing.sm,
  },
  contactLink: {
    ...Typography.body.md,
    color: Colors.primary[500],
  },
  contactAddress: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    lineHeight: 20,
  },
});

export default styles;
