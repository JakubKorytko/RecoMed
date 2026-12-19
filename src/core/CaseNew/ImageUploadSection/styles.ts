import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  imageUploadButton: {
    borderRadius: Sizes.borderRadius.lg,
    borderWidth: 1,
    borderStyle: 'dashed',
    paddingVertical: Sizes.spacing.xxl,
    alignItems: 'center',
  },
  iconTransition: {
    transitionProperty: ['transform'],
    transitionDuration: 180,
  },
  iconLifted: {
    transform: [{ translateY: -4 }],
  },
  imageUploadText: {
    ...Typography.label.lg,
    marginTop: Sizes.spacing.sm,
  },
  imageUploadHint: {
    ...Typography.body.sm,
    marginTop: Sizes.spacing.xs,
  },
  uploadedImagesCard: {
    marginTop: Sizes.spacing.md,
    padding: 0,
    overflow: 'hidden',
  },
  removedItem: {
    opacity: 0.6,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
  },
  actionButton: {
    padding: Sizes.spacing.xs,
  },
});

export default styles;
