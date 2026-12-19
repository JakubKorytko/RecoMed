import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  card: {
    borderRadius: Sizes.borderRadius.lg,
    borderWidth: 1,
    padding: Sizes.spacing.lg,
    gap: Sizes.spacing.md,
    marginBottom: Sizes.spacing.sm,
  },
  lineShort: { height: 14, width: '30%', borderRadius: Sizes.borderRadius.sm },
  lineLong: { height: 12, width: '95%', borderRadius: Sizes.borderRadius.sm },
  lineMedium: { height: 12, width: '70%', borderRadius: Sizes.borderRadius.sm },
});

export default styles;
