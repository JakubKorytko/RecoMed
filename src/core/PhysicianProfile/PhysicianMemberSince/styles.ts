import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  memberSince: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Sizes.spacing.xs,
    marginBottom: Sizes.spacing.lg,
  },
  memberSinceWide: {
    justifyContent: 'flex-start',
  },
  memberSinceText: {
    ...Typography.body.sm,
  },
});

export default styles;
