import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import Typography from '@src/theme/typography';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Sizes.spacing.md,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
  },
  pinnedBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryTag: {
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: 4,
    borderRadius: Sizes.borderRadius.sm,
  },
  categoryText: {
    ...Typography.label.sm,
    fontFamily: fonts.semibold,
  },
  timestamp: {
    ...Typography.body.sm,
  },
  title: {
    ...Typography.title.md,
    marginBottom: Sizes.spacing.sm,
  },
  content: {
    ...Typography.body.md,
    lineHeight: 20,
    marginBottom: Sizes.spacing.md,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  authorInfo: {
    marginLeft: Sizes.spacing.sm,
  },
  authorName: {
    ...Typography.label.md,
  },
  authorRole: {
    ...Typography.body.sm,
    marginTop: 2,
  },
  tags: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
    marginBottom: Sizes.spacing.md,
  },
  tag: {
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: 2,
    borderRadius: Sizes.borderRadius.sm,
  },
  tagText: {
    ...Typography.body.sm,
  },
  moreTagsText: {
    ...Typography.body.sm,
    marginLeft: Sizes.spacing.xs,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stats: {
    flexDirection: 'row',
    gap: Sizes.spacing.lg,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
  },
  statText: {
    ...Typography.body.sm,
  },
  participants: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  participantAvatar: {
    borderWidth: 2,
    borderRadius: 16,
  },
  participantMore: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  participantMoreText: {
    ...Typography.label.sm,
  },
});

export default styles;
