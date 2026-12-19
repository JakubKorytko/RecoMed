import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  label: {
    ...Typography.label.lg,
    marginBottom: Sizes.spacing.sm,
  },
  required: {
    color: '#EF4444',
  },
});

export default styles;
