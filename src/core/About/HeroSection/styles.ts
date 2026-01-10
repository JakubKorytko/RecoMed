import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  section: {
    marginBottom: Sizes.spacing.lg,
  },
  gradient: {
    alignItems: 'center',
    paddingVertical: Sizes.spacing.xxxl,
    paddingHorizontal: Sizes.spacing.lg,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Sizes.spacing.md,
  },
  title: {
    ...Typography.display.sm,
    color: '#FFFFFF',
    marginBottom: Sizes.spacing.xs,
  },
  subtitle: {
    ...Typography.body.lg,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: Sizes.spacing.lg,
  },
  versionBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.xs,
    borderRadius: Sizes.borderRadius.full,
  },
  versionText: {
    ...Typography.label.md,
    color: '#FFFFFF',
  },
});

export default styles;
