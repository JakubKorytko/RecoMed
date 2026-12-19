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
    ...profileHeaderSharedStyles.hospitalRow,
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
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'stretch',
    gap: Sizes.spacing.md,
    width: '100%',
  },
  actionsRowWide: {
    justifyContent: 'flex-start',
  },
  actionButtonCompact: {
    flexGrow: 1,
    flexBasis: '47%',
    maxWidth: '100%',
    justifyContent: 'center',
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
  messageButtonFull: {
    flexBasis: '100%',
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
    flexGrow: 1,
    flexBasis: '48%',
    maxWidth: '100%',
    justifyContent: 'center',
  },
  banButtonText: {
    ...Typography.label.md,
    color: '#FFFFFF',
  },
});

export default styles;
