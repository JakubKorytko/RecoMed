import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  section: {
    marginBottom: Sizes.spacing.xl,
    paddingHorizontal: Sizes.spacing.lg,
  },
  title: {
    ...Typography.title.lg,
    color: Colors.text.primary,
    marginBottom: Sizes.spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.md,
  },
  tile: {
    flexGrow: 1,
    flexBasis: '45%',
    flexDirection: 'row',
    alignItems: 'center',
    padding: Sizes.spacing.md,
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
  },
  card: {
    padding: Sizes.spacing.md,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Sizes.spacing.lg,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: Sizes.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Sizes.spacing.md,
  },
  content: {
    flex: 1,
  },
  itemTitle: {
    ...Typography.title.sm,
    color: Colors.text.primary,
    marginBottom: 4,
  },
  itemDescription: {
    ...Typography.body.sm,
    color: Colors.text.secondary,
  },
});

export default styles;
