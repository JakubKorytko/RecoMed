import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.md,
  },
});

export default styles;
