import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  mark: {
    alignSelf: 'flex-start',
    paddingVertical: Sizes.spacing.xs,
    borderRadius: Sizes.borderRadius.md,
  },
  text: {
    ...Typography.body.sm,
    textDecorationLine: 'underline',
  },
});

export default styles;
