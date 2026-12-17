import { StyleSheet } from 'react-native';
import layoutStyles from '#app/shared/layoutStyles';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background.primary },
  scrollView: { flex: 1 },
  scrollContent: { padding: Sizes.spacing.lg, paddingBottom: 100 },
  wideStatus: { padding: Sizes.spacing.lg },
  widePlaceholderRow: { flexDirection: 'row', gap: Sizes.spacing.lg },
  widePlaceholderMain: { flex: 3, minHeight: 420 },
  widePlaceholderSide: { flex: 2, minHeight: 420 },
  wideBody: {
    flex: 1,
    minHeight: 0,
    minWidth: 0,
    width: '100%',
    overflow: 'hidden',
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
  replyThread: {
    marginLeft: Sizes.spacing.lg,
    paddingLeft: Sizes.spacing.md,
    borderLeftWidth: 1,
    borderLeftColor: 'rgba(22, 163, 74, 0.7)',
    minWidth: 0,
    alignSelf: 'stretch',
  },
  contentCard: {
    marginBottom: Sizes.spacing.md,
    ...layoutStyles.constrainedBlock,
    overflow: 'hidden',
  },
  contentText: {
    ...Typography.body.lg,
    ...layoutStyles.bodyTextWrap,
    color: Colors.text.secondary,
    lineHeight: 26,
  },
  repliesSection: {
    marginTop: Sizes.spacing.md,
    ...layoutStyles.constrainedBlock,
  },
  sectionTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
    marginBottom: Sizes.spacing.md,
  },
});

export default styles;
