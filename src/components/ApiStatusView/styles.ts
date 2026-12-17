import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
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
  placeholderStack: {
    position: 'relative',
    width: '100%',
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
  barsMuted: {
    opacity: 0.35,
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
  messageCard: {
    width: '100%',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.xl,
    padding: Sizes.spacing.xl,
  },
  retryButton: {
    marginTop: Sizes.spacing.md,
    alignSelf: 'center',
  },
  statusTitle: {
    textAlign: 'center',
    fontSize: 16,
    fontFamily: fonts.bold,
  },
  statusMessage: {
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 18,
  },
});

export default styles;
