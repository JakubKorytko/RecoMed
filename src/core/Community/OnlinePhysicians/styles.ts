import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  section: {
    marginBottom: Sizes.spacing.lg,
  },
  title: {
    ...Typography.title.lg,
    color: Colors.text.primary,
    paddingHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.md,
  },
  scroll: {
    paddingHorizontal: Sizes.spacing.lg,
    gap: Sizes.spacing.lg,
  },
  item: {
    alignItems: 'center',
    width: 72,
  },
  name: {
    ...Typography.body.sm,
    color: Colors.text.secondary,
    marginTop: Sizes.spacing.xs,
    textAlign: 'center',
  },
});

export default styles;
