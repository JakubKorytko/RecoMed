import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.xl,
    padding: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Sizes.spacing.lg,
  },
  title: {
    marginBottom: 0,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
  },
  metaText: {
    ...Typography.body.sm,
  },
});

export default styles;
