import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  card: {
    marginBottom: Sizes.spacing.md,
  },
  sectionTitle: {
    ...Typography.title.md,
    marginBottom: Sizes.spacing.md,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    paddingVertical: Sizes.spacing.sm,
    borderBottomWidth: 1,
  },
  text: {
    ...Typography.body.md,
  },
});

export default styles;
