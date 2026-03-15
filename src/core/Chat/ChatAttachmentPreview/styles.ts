import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  attachmentPreview: {
    paddingHorizontal: Sizes.spacing.md,
    paddingTop: Sizes.spacing.sm,
    borderTopWidth: 1,
  },
  attachmentChip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: Sizes.spacing.xs,
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: Sizes.spacing.xs,
    borderRadius: Sizes.borderRadius.md,
    maxWidth: '80%',
  },
  attachmentName: {
    ...Typography.label.sm,
    flex: 1,
  },
});

export default styles;
