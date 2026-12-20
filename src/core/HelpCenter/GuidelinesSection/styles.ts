import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  section: {
    marginBottom: Sizes.spacing.lg,
  },
  card: {
    padding: Sizes.spacing.md,
    gap: Sizes.spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.md,
  },
  badge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    ...Typography.body.sm,
    fontFamily: fonts.semibold,
  },
  rule: {
    ...Typography.body.md,
    flex: 1,
  },
});

export default styles;
