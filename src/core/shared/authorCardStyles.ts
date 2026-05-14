import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const authorCardStyles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.lg,
    marginBottom: Sizes.spacing.lg,
  },
  info: {
    flex: 1,
    marginLeft: Sizes.spacing.md,
  },
  name: {
    ...Typography.title.md,
  },
  role: {
    ...Typography.body.sm,
    marginTop: 2,
  },
  date: {
    ...Typography.body.sm,
    marginTop: 4,
  },
});

export default authorCardStyles;
