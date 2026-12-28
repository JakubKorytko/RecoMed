import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  attachmentPreview: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Sizes.spacing.md,
    paddingTop: Sizes.spacing.sm,
    borderTopWidth: 1,
    gap: Sizes.spacing.xs,
  },
  thumbnail: { width: 32, height: 32, borderRadius: Sizes.borderRadius.sm },
  attachmentChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: Sizes.spacing.xs,
    borderRadius: Sizes.borderRadius.md,
    maxWidth: '80%',
  },
  attachmentName: {
    ...Typography.label.sm,
    flexShrink: 1,
  },
});

export default styles;
