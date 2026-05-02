import { StyleSheet } from 'react-native';
import Typography from '@src/theme/typography';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  sectionTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
    marginTop: Sizes.spacing.sm,
  },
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
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
  },
  emptyText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
  },

  sectionList: {
    maxHeight: 320,
  },
});

export default styles;
