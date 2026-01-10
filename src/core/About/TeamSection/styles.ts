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
  scroll: {
    gap: Sizes.spacing.md,
  },
  member: {
    width: 120,
    alignItems: 'center',
    backgroundColor: Colors.background.secondary,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.md,
    borderWidth: 1,
    borderColor: Colors.border.default,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary[600],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Sizes.spacing.sm,
  },
  avatarText: {
    ...Typography.title.md,
    color: Colors.text.primary,
  },
  name: {
    ...Typography.label.md,
    color: Colors.text.primary,
    textAlign: 'center',
  },
  role: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    textAlign: 'center',
    marginTop: 2,
  },
});

export default styles;
