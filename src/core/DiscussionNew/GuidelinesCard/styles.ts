import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  guidelinesCard: {
    marginBottom: Sizes.spacing.xl,
  },
  guidelinesTitle: {
    ...Typography.label.lg,
    marginBottom: Sizes.spacing.xs,
  },
  guidelinesText: {
    ...Typography.body.sm,
    lineHeight: 18,
  },
});

export default styles;
