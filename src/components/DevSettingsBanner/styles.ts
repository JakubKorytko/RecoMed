import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  host: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: Sizes.spacing.md,
    zIndex: 1000,
    elevation: 1000,
  },
  banner: {
    alignSelf: 'center',
    maxWidth: '100%',
    alignItems: 'center',
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    gap: Sizes.spacing.sm,
  },
  bannerCollapsed: {
    paddingVertical: Sizes.spacing.xs,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Sizes.spacing.sm,
  },
  headerRowCollapsed: {
    alignItems: 'center',
  },
  copy: {
    flexShrink: 0,
    alignItems: 'center',
    gap: 2,
  },
  collapseButton: {
    padding: Sizes.spacing.xs,
    marginTop: -Sizes.spacing.xs,
    marginRight: -Sizes.spacing.xs,
  },
  title: {
    ...Typography.label.md,
    textAlign: 'center',
  },
  subtitle: {
    ...Typography.body.sm,
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Sizes.spacing.sm,
  },
  actionButton: {
    borderRadius: Sizes.borderRadius.sm,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.xs,
  },
  actionText: {
    ...Typography.label.sm,
    color: '#FFFFFF',
  },
  resetButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
  },
  resetText: {
    ...Typography.label.sm,
  },
});

export default styles;
