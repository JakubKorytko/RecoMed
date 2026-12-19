import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  container: {
    marginTop: Sizes.spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Sizes.spacing.md,
    gap: Sizes.spacing.md,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    ...Typography.title.lg,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: Sizes.spacing.xxl,
  },
  emptyText: {
    ...Typography.body.md,
    marginTop: Sizes.spacing.md,
  },
});

export default styles;
