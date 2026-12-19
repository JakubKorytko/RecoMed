import { StyleSheet } from 'react-native';
import Typography from '@src/theme/typography';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  container: {
    borderRadius: Sizes.borderRadius.lg,
    borderWidth: 1,
    padding: Sizes.spacing.lg,
  },
  plain: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    paddingHorizontal: 0,
    paddingVertical: Sizes.spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  textContainer: {
    marginLeft: Sizes.spacing.md,
    flex: 1,
  },
  title: {
    ...Typography.title.sm,
  },
  message: {
    ...Typography.body.md,
    marginTop: Sizes.spacing.sm,
    lineHeight: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Sizes.spacing.sm,
    paddingVertical: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    marginTop: Sizes.spacing.md,
  },
  actionText: {
    ...Typography.label.lg,
  },
});

export default styles;
