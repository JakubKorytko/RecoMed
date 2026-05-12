import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  profileHeader: {
    alignItems: 'center',
    paddingVertical: Sizes.spacing.xl,
    paddingHorizontal: Sizes.spacing.lg,
  },
  profileHeaderWide: {
    alignItems: 'flex-start',
  },
  name: {
    ...Typography.headline.lg,
    marginTop: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.sm,
  },
  credentialsRow: {
    flexDirection: 'row',
    gap: Sizes.spacing.xs,
    marginBottom: Sizes.spacing.md,
  },
  credentialBadge: {
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: 4,
    borderRadius: Sizes.borderRadius.sm,
  },
  credentialText: {
    ...Typography.label.sm,
  },
  specializationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.full,
    marginBottom: Sizes.spacing.md,
  },
  specializationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: Sizes.spacing.sm,
  },
  specializationText: {
    ...Typography.label.md,
    fontWeight: '600',
  },
  hospitalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
    marginBottom: Sizes.spacing.xs,
  },
  hospitalText: {
    ...Typography.body.md,
  },
  experience: {
    ...Typography.body.sm,
    marginBottom: Sizes.spacing.lg,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: Sizes.spacing.md,
  },
  actionsRowWide: {
    flexWrap: 'wrap',
  },
  messageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.xl,
    paddingVertical: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1.5,
  },
  messageButtonText: {
    ...Typography.label.md,
  },
  reportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.xl,
    paddingVertical: Sizes.spacing.md,
    borderWidth: 1.5,
    borderRadius: Sizes.borderRadius.md,
  },
  reportButtonText: {
    ...Typography.label.md,
  },
  followButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.xl,
    paddingVertical: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
  },
  followButtonText: {
    ...Typography.label.md,
    color: '#FFFFFF',
  },
  banButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.lg,
    paddingVertical: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
  },
  actionButtonWide: {
    flexBasis: '48%',
  },
  banButtonText: {
    ...Typography.label.md,
    color: '#FFFFFF',
  },
});

export default styles;
