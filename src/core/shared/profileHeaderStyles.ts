import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const profileHeaderSharedStyles = StyleSheet.create({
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
  },
  hospitalText: {
    ...Typography.body.md,
  },
});

export default profileHeaderSharedStyles;
