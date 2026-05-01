import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: Sizes.spacing.lg,
  },
  placeholders: {
    width: '100%',
    gap: Sizes.spacing.md,
  },
  placeholderItem: {
    width: '100%',
    minHeight: 120,
    borderRadius: Sizes.borderRadius.lg,
    borderWidth: 1,
    padding: Sizes.spacing.md,
    overflow: 'hidden',
  },
  bars: {
    gap: Sizes.spacing.sm,
  },
  bar: {
    borderRadius: Sizes.borderRadius.sm,
  },
  bar1: {
    height: 14,
    width: '70%',
  },
  bar2: {
    height: 12,
    width: '88%',
  },
  bar3: {
    height: 12,
    width: '62%',
  },
  failedWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default styles;
