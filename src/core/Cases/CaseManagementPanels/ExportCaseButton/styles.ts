import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  transitionsContainer: {
    marginBottom: Sizes.spacing.lg,
  },
  exportButton: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
    paddingHorizontal: Sizes.spacing.lg,
    paddingVertical: Sizes.spacing.sm,
    alignSelf: 'flex-start',
    marginTop: Sizes.spacing.xs,
  },
  exportButtonText: {
    ...Typography.label.md,
    fontFamily: fonts.bold,
  },
});

export default styles;
