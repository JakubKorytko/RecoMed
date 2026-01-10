import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: Sizes.spacing.lg,
    gap: Sizes.spacing.md,
    marginBottom: Sizes.spacing.lg,
  },
  card: {
    flex: 1,
    backgroundColor: Colors.background.secondary,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border.default,
  },
  number: {
    ...Typography.headline.sm,
    color: Colors.text.primary,
    marginTop: Sizes.spacing.sm,
  },
  label: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    marginTop: 2,
  },
});

export default styles;
