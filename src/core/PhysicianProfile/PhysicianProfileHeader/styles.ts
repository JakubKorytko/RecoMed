import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import Colors from '@src/theme/colors';
import profileHeaderSharedStyles from '#app/shared/profileHeaderStyles';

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
    color: Colors.text.primary,
    marginTop: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.sm,
  },
  ...profileHeaderSharedStyles,
  hospitalRow: {
    marginBottom: Sizes.spacing.xs,
  },
  hospitalText: {
    ...profileHeaderSharedStyles.hospitalText,
    color: Colors.text.secondary,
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
