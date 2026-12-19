import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  section: {
    marginTop: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.lg,
    marginHorizontal: Sizes.spacing.lg,
  },
  gradient: {
    alignItems: 'center',
    paddingVertical: Sizes.spacing.xxl,
    paddingHorizontal: Sizes.spacing.lg,
    borderRadius: Sizes.borderRadius.xl,
    borderWidth: 1,
    overflow: 'hidden',
  },
  logoContainer: {
    width: 72,
    height: 72,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Sizes.spacing.md,
  },
  title: {
    ...Typography.display.sm,
    marginBottom: Sizes.spacing.xs,
  },
  subtitle: {
    ...Typography.body.lg,
    marginBottom: Sizes.spacing.lg,
  },
  versionBadge: {
    borderWidth: 1,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.xs,
    borderRadius: Sizes.borderRadius.full,
  },
  versionText: {
    ...Typography.label.md,
  },
});

export default styles;
