import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: Sizes.spacing.lg,
    gap: Sizes.spacing.md,
    marginBottom: Sizes.spacing.xl,
  },
  button: {
    flex: 1,
    alignItems: 'center',
  },
  icon: {
    width: 56,
    height: 56,
    borderRadius: Sizes.borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Sizes.spacing.sm,
  },
  text: {
    ...Typography.label.sm,
    color: Colors.text.secondary,
    textAlign: 'center',
  },
});

export default styles;
