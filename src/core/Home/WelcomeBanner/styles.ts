import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  banner: {
    marginHorizontal: Sizes.spacing.lg,
    marginTop: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  left: {
    flex: 1,
  },
  text: {
    ...Typography.body.md,
  },
  name: {
    ...Typography.headline.lg,
    marginTop: 2,
  },
  subtext: {
    ...Typography.body.sm,
    marginTop: Sizes.spacing.xs,
  },
});

export default styles;
