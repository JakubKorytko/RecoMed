import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  card: {
    marginBottom: Sizes.spacing.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Sizes.spacing.sm,
  },
  author: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  authorInfo: {
    marginLeft: Sizes.spacing.sm,
    flex: 1,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
  },
  authorName: {
    ...Typography.label.md,
  },
  editedText: {
    ...Typography.body.sm,
    fontStyle: 'italic',
  },
  time: {
    ...Typography.body.sm,
  },
  moreButton: {
    padding: Sizes.spacing.xs,
  },
  content: {
    ...Typography.body.md,
    marginBottom: Sizes.spacing.sm,
    lineHeight: 22,
  },
  actions: {
    flexDirection: 'row',
    gap: Sizes.spacing.lg,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
  },
  actionText: {
    ...Typography.label.sm,
  },
});

export default styles;
