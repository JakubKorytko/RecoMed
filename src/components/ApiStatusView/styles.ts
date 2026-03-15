import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Sizes.spacing.lg,
  },
  icon: {
    marginBottom: Sizes.spacing.xs,
  },
  message: {
    textAlign: 'center',
  },
  messageSpaced: {
    marginTop: Sizes.spacing.sm,
  },
});

export default styles;
