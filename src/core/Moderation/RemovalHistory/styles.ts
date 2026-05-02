import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import Colors from '@src/theme/colors';

const styles = StyleSheet.create({
  cardMeta: {
    ...Typography.body.sm,
    color: Colors.text.secondary,
  },
  sectionTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
    marginTop: Sizes.spacing.sm,
  },
  sectionList: {
    maxHeight: 320,
  },
  card: {
    gap: Sizes.spacing.sm,
  },
  cardTitle: {
    ...Typography.title.sm,
    color: Colors.text.primary,
  },
  emptyText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
  },
});

export default styles;
