import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  banner: {
    marginHorizontal: Sizes.spacing.lg,
    marginTop: Sizes.spacing.md,
    marginBottom: Sizes.spacing.lg,
    borderRadius: Sizes.borderRadius.xl,
    overflow: 'hidden',
  },
  gradient: {
    padding: Sizes.spacing.xl,
    borderRadius: Sizes.borderRadius.xl,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  left: {
    flex: 1,
  },
  text: {
    ...Typography.body.lg,
    color: Colors.text.secondary,
  },
  name: {
    ...Typography.headline.lg,
    color: Colors.text.primary,
    marginTop: Sizes.spacing.xs,
  },
  subtext: {
    ...Typography.body.sm,
    color: Colors.primary[400],
    marginTop: Sizes.spacing.sm,
  },
});

export default styles;
