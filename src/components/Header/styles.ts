import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import Typography from '@src/theme/typography';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.md,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 44,
  },
  left: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: Sizes.spacing.sm,
    padding: Sizes.spacing.xs,
  },
  titleContainer: {
    flexShrink: 1,
    minWidth: 0,
  },
  titleContainerWeb: {
    cursor: 'auto',
  },
  title: {
    ...Typography.headline.md,
  },
  titleCrowded: {
    ...Typography.headline.sm,
  },
  subtitle: {
    ...Typography.body.sm,
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.md,
  },
  actionsCrowded: {
    gap: Sizes.spacing.xs,
  },
  actionButton: {
    position: 'relative',
    padding: Sizes.spacing.xs,
    borderRadius: Sizes.borderRadius.md,
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    ...Typography.label.sm,
    fontFamily: fonts.bold,
    fontSize: 10,
    color: '#FFFFFF',
  },
});

export default styles;
