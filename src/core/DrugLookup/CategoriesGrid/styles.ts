import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.md,
  },
  card: {
    flexGrow: 1,
    flexBasis: '44%',
    borderWidth: 1,
    alignItems: 'center',
    padding: Sizes.spacing.lg,
    borderRadius: Sizes.borderRadius.lg,
  },
  cardWide: {
    flexBasis: '30%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.md,
  },
  iconWide: {
    marginBottom: 0,
  },
  labelWide: {
    textAlign: 'left',
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Sizes.spacing.sm,
  },
  label: {
    ...Typography.label.lg,
    textAlign: 'center',
  },
});

export default styles;
