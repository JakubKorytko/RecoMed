import { StyleSheet } from 'react-native';
import Typography from '@src/theme/typography';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    alignItems: 'center',
    padding: Sizes.spacing.xl,
  },
  message: {
    ...Typography.body.md,
    marginTop: Sizes.spacing.md,
    textAlign: 'center',
  },
});

export default styles;
