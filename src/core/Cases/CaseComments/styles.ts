import { StyleSheet } from 'react-native';
import layoutStyles from '#app/shared/layoutStyles';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import withAlpha from '@src/theme/withAlpha';

const styles = StyleSheet.create({
  sectionTitle: {
    ...Typography.eyebrow,
    color: Colors.text.tertiary,
  },
  replyingToBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: withAlpha(Colors.primary[500], 'soft'),
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.md,
  },
  replyingToText: {
    ...Typography.label.sm,
    color: Colors.primary[400],
  },
  commentInputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  commentInputContainer: {
    padding: Sizes.spacing.md,
    backgroundColor: Colors.background.secondary,
    borderTopWidth: 1,
    borderTopColor: Colors.border.default,
  },
  commentInputWrap: {
    flex: 1,
    borderRadius: Sizes.borderRadius.lg,
    borderWidth: 1,
    marginRight: Sizes.spacing.sm,
  },
  commentInput: {
    ...Typography.body.md,
    color: Colors.text.primary,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    maxHeight: 100,
    outlineWidth: 0,
    outlineStyle: 'solid',
    outlineColor: 'transparent',
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyComments: {
    ...Typography.body.md,
    textAlign: 'center',
  },
  commentsSection: {
    marginTop: Sizes.spacing.md,
    ...layoutStyles.constrainedBlock,
  },
  commentCard: {
    ...layoutStyles.constrainedBlock,
    marginBottom: 0,
    paddingVertical: Sizes.spacing.md,
    overflow: 'hidden',
  },
  commentCardNested: {
    marginBottom: 0,
  },
  /** Pulls the show/hide row up against the card when a thread continues below */
  commentCardTightBottom: {
    marginBottom: 2,
  },
  commentThread: {
    marginBottom: 0,
    ...layoutStyles.constrainedBlock,
  },
  replyThread: {
    marginLeft: Sizes.spacing.lg,
    paddingLeft: Sizes.spacing.md,
    borderLeftWidth: 1,
    borderLeftColor: Colors.border.light,
    minWidth: 0,
    alignSelf: 'stretch',
    // A full width plus the indent would push the thread past its parent.
    width: 'auto',
  },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Sizes.spacing.sm,
    minWidth: 0,
  },
  commentAuthor: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    minWidth: 0,
  },
  commentAuthorInfo: {
    marginLeft: Sizes.spacing.sm,
    flex: 1,
    minWidth: 0,
  },
  commentAuthorName: {
    ...Typography.label.md,
    color: Colors.text.primary,
  },
  commentNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
    minWidth: 0,
  },
  authorBadge: {
    flexShrink: 0,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: Sizes.borderRadius.sm,
  },
  authorBadgeText: {
    ...Typography.label.sm,
    fontSize: 10,
  },
  commentCardAccepted: {
    borderWidth: 1,
    paddingHorizontal: Sizes.spacing.md,
  },
  replyAvatars: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Sizes.spacing.xs,
  },
  replyAvatar: {
    borderWidth: 2,
    borderRadius: 14,
  },
  replyAvatarOverlap: {
    marginLeft: -8,
  },
  commentsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Sizes.spacing.md,
  },
  sortRow: {
    flexDirection: 'row',
    gap: Sizes.spacing.md,
  },
  sortOption: {
    ...Typography.label.sm,
  },
  emptyCommentsBox: {
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    paddingVertical: Sizes.spacing.xl,
  },
  commentInputAvatar: {
    marginRight: Sizes.spacing.sm,
    alignSelf: 'flex-end',
    marginBottom: 6,
  },
  commentTime: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
  },
  acceptedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flexShrink: 0,
    backgroundColor: withAlpha(Colors.success, 'soft'),
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: 2,
    borderRadius: Sizes.borderRadius.sm,
  },
  acceptedText: {
    ...Typography.label.sm,
    color: Colors.success,
  },
  commentContent: {
    ...Typography.body.md,
    ...layoutStyles.bodyTextWrap,
    color: Colors.text.secondary,
    marginBottom: Sizes.spacing.sm,
  },
  quoteBox: {
    ...layoutStyles.constrainedBlock,
    borderLeftWidth: 3,
    borderRadius: Sizes.borderRadius.sm,
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: Sizes.spacing.xs,
    marginBottom: Sizes.spacing.sm,
  },
  quoteAuthor: {
    ...Typography.label.sm,
    marginBottom: 2,
  },
  quoteText: {
    ...Typography.body.sm,
    ...layoutStyles.bodyTextWrap,
  },
  commentActions: {
    flexDirection: 'row',
    gap: Sizes.spacing.lg,
  },
  commentAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
  },
  commentActionText: {
    ...Typography.label.sm,
    color: Colors.text.tertiary,
  },
  commentActionTextActive: {
    color: Colors.error,
  },
});

export default styles;
