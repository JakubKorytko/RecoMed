import { StyleSheet } from 'react-native';
import Typography from '@src/theme/typography';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'flex-start',
    gap: Sizes.spacing.sm,
  },
  chipWrapper: {
    flexShrink: 0,
    maxWidth: '100%',
  },
  chipLocked: {
    opacity: 0.4,
  },
  chip: {
    flexDirection: 'row',
    flexShrink: 0,
    alignItems: 'center',
    gap: Sizes.spacing.xs,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.full,
    borderWidth: 1,
    maxWidth: '100%',
  },
  chipText: {
    flexShrink: 1,
    ...Typography.label.md,
  },
});

export default styles;
