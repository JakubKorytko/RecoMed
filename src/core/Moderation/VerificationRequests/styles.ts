import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  sectionTitle: {
    ...Typography.title.md,
    marginTop: Sizes.spacing.sm,
  },
  sectionTitleWide: { marginTop: 0 },
  card: {
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.md,
  },
  cardTitle: { ...Typography.title.sm },
  fact: { ...Typography.body.sm },
  emptyText: { ...Typography.body.md },
  actionRow: {
    flexDirection: 'row',
    gap: Sizes.spacing.sm,
  },
  historyTitle: { ...Typography.title.sm },
});

export default styles;
