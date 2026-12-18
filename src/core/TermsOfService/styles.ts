import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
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
    flexDirection: 'row',
    gap: Sizes.spacing.xl,
    alignItems: 'stretch',
    flex: 1,
    minHeight: 0,
  },
  wideSidebar: {
    flexBasis: 360,
    flexShrink: 0,
    flexGrow: 0,
    gap: Sizes.spacing.lg,
    alignSelf: 'flex-start',
  },
  wideMainScroll: {
    flex: 1,
    minHeight: 0,
    alignSelf: 'stretch',
  },
  wideMainScrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
  },
  wideMain: {
    flex: 1,
    minWidth: 0,
    maxWidth: 920,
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
  introCard: {
    marginBottom: Sizes.spacing.md,
  },
  introTitle: {
    ...Typography.title.lg,
    color: Colors.text.primary,
    marginBottom: Sizes.spacing.sm,
  },
  introText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    lineHeight: 22,
  },
  warningCard: {
    marginBottom: Sizes.spacing.lg,
    backgroundColor: withAlpha(Colors.warning, 'subtle'),
    borderColor: withAlpha(Colors.warning, 'strong'),
    borderWidth: 1,
  },
  warningHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.sm,
  },
  warningTitle: {
    ...Typography.title.sm,
    color: Colors.warning,
  },
  warningText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    lineHeight: 20,
  },
  termsCard: {
    marginBottom: Sizes.spacing.lg,
  },
  termsSection: {
    marginBottom: Sizes.spacing.xl,
  },
  termsTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Sizes.spacing.md,
  },
  termsNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Sizes.spacing.md,
  },
  termsNumberText: {
    ...Typography.label.md,
    color: '#FFFFFF',
    fontFamily: fonts.bold,
  },
  termsTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
    flex: 1,
  },
  termsContent: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    lineHeight: 22,
    marginLeft: 40,
  },
  agreementCard: {
    alignItems: 'center',
    backgroundColor: withAlpha(Colors.success, 'subtle'),
    borderColor: withAlpha(Colors.success, 'strong'),
    borderWidth: 1,
  },
  agreementText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginTop: Sizes.spacing.md,
    lineHeight: 22,
  },
  contactSection: {
    alignItems: 'center',
    marginTop: Sizes.spacing.lg,
  },
  contactTitle: {
    ...Typography.body.md,
    color: Colors.text.tertiary,
    marginBottom: Sizes.spacing.xs,
  },
  contactLink: {
    ...Typography.label.lg,
    color: Colors.primary[500],
  },
});

export default styles;
