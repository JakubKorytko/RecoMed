import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import Colors from '@src/theme/colors';

const styles = StyleSheet.create({
  panel: {
    gap: Sizes.spacing.lg,
  },
  panelTitle: {
    ...Typography.title.lg,
    color: Colors.text.primary,
  },
  searchCard: {
    padding: 0,
    overflow: 'hidden',
  },
  searchInput: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
  },
  feedbackText: {
    ...Typography.body.sm,
    marginTop: Sizes.spacing.sm,
  },
  sectionTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
    marginTop: Sizes.spacing.sm,
  },
  sectionLabel: {
    ...Typography.label.md,
    color: Colors.text.primary,
    marginTop: Sizes.spacing.xs,
  },
  sectionList: {
    maxHeight: 360,
  },
  sectionListWide: {
    height: 360,
    maxHeight: 360,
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
  emptyText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
  },
  buttonSubsection: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.xs,
  },
  smallButton: {
    flexGrow: 0,
    flexShrink: 0,
  },
  historyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.xl,
    alignItems: 'flex-start',
  },
  historyColumn: {
    flex: 1,
    minWidth: 320,
    gap: Sizes.spacing.sm,
  },
});

export default styles;
