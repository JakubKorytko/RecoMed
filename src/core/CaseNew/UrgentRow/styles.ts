import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import type {
  AnimatedTextStyle,
  AnimatedViewStyle,
} from '@src/theme/animations';

const rowTransition: AnimatedViewStyle = {
  transitionProperty: ['borderColor', 'backgroundColor'],
  transitionDuration: 220,
};
const textTransition: AnimatedTextStyle = {
  transitionProperty: ['color'],
  transitionDuration: '220ms',
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.md,
    paddingHorizontal: Sizes.spacing.md,
    marginBottom: Sizes.spacing.lg,
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
  },
  textBlock: {
    flex: 1,
  },
  title: {
    ...Typography.eyebrow,
  },
  message: {
    ...Typography.body.sm,
  },
});

export { rowTransition, textTransition };
export default styles;
