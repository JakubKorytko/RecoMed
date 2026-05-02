import { StyleSheet } from 'react-native';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  card: {
    gap: Sizes.spacing.sm,
  },
  cardTitle: {
    ...Typography.title.sm,
    color: Colors.text.primary,
  },
  cardMeta: {
    ...Typography.body.sm,
    color: Colors.text.secondary,
  },

  emptyText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
  },

  roleButtonsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.xs,
  },
});

export default styles;
