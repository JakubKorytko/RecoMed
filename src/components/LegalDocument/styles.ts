import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import fonts from '@src/theme/fonts';

const styles = StyleSheet.create({
  section: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    overflow: 'hidden',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.md,
    padding: Sizes.spacing.md,
  },
  badge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    ...Typography.label.md,
    color: '#FFFFFF',
    fontFamily: fonts.bold,
  },
  sectionTitle: { ...Typography.title.md, flex: 1 },
  body: { paddingHorizontal: Sizes.spacing.md },
  bodyText: {
    ...Typography.body.md,
    lineHeight: 22,
    paddingLeft: 40,
    paddingBottom: Sizes.spacing.lg,
  },
  answerTrack: { position: 'relative' },
  measure: { position: 'absolute', opacity: 0, left: 0, right: 0 },
  clip: { overflow: 'hidden' },
  wideRow: {
    flex: 1,
    flexDirection: 'row',
    minHeight: 0,
    gap: Sizes.spacing.xl,
    width: '100%',
    maxWidth: 1240,
    alignSelf: 'center',
  },
  tocColumn: {
    flexBasis: 320,
    flexGrow: 0,
    flexShrink: 0,
    gap: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.xl,
  },
  toc: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.sm,
  },
  tocHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: Sizes.spacing.xs,
  },
  tocTitle: { ...Typography.eyebrow },
  tocToggle: { ...Typography.label.md },
  tocItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.md,
  },
  tocBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tocBadgeText: { ...Typography.label.sm, color: '#FFFFFF' },
  tocLabel: { ...Typography.body.md, flex: 1 },
  mainScroll: { flex: 1, minHeight: 0 },
  mainContent: { paddingBottom: Sizes.spacing.xxxl },
  mainColumn: {
    width: '100%',
    maxWidth: 820,
    alignSelf: 'center',
    gap: Sizes.spacing.md,
  },
  compactContent: {
    padding: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.xxxl,
    gap: Sizes.spacing.md,
  },
});

export default styles;
