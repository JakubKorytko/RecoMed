import { StyleSheet } from 'react-native';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background.primary },
  scrollView: { flex: 1 },
  scrollContent: { padding: Sizes.spacing.lg, paddingBottom: 100 },
  scrollContentWide: {
    padding: Sizes.spacing.xl,
    paddingBottom: Sizes.spacing.xxl,
  },
  errorContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText: {
    ...Typography.title.md,
    color: Colors.text.secondary,
    marginTop: Sizes.spacing.md,
  },
  title: {
    ...Typography.headline.lg,
    color: Colors.text.primary,
    marginBottom: Sizes.spacing.lg,
  },
  wideLayout: {
    flexDirection: 'row',
    flexWrap: 'nowrap',
    alignItems: 'flex-start',
    gap: Sizes.spacing.xl,
    width: '100%',
    maxWidth: 1360,
    alignSelf: 'center',
  },
  leftColumn: { flexGrow: 0, flexShrink: 0, flexBasis: 320, minWidth: 280 },
  replyThread: {
    marginLeft: Sizes.spacing.lg,
    paddingLeft: Sizes.spacing.md,
    borderLeftWidth: 1,
    borderLeftColor: 'rgba(22, 163, 74, 0.7)',
  },
  replyChildren: { marginTop: Sizes.spacing.sm },
  rightColumnShell: { flex: 1, minWidth: 0, alignItems: 'center' },
  rightColumn: {
    width: '100%',
    maxWidth: 860,
    minWidth: 0,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.md,
    gap: Sizes.spacing.md,
  },
  contentCard: { marginBottom: Sizes.spacing.md },
  contentText: {
    ...Typography.body.lg,
    color: Colors.text.secondary,
    lineHeight: 26,
  },
  repliesSection: { marginTop: Sizes.spacing.md },
  sectionTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
    marginBottom: Sizes.spacing.md,
  },
});

export default styles;
