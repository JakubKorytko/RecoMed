import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  anchor: {
    position: 'absolute',
    top: Sizes.spacing.md,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
    paddingHorizontal: Sizes.spacing.lg,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.full,
    boxShadow: '0px 4px 12px rgba(0,0,0,0.35)',
  },
  text: {
    ...Typography.label.md,
    color: '#FFFFFF',
  },
});

export default styles;
