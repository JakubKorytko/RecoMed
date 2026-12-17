import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Sizes.spacing.lg,
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.lg,
  },
  button: {
    flexGrow: 1,
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.full,
    paddingVertical: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.md,
  },
  text: {
    ...Typography.label.md,
  },
});

export default styles;
