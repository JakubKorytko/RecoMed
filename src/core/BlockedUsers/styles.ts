import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  widePage: { flex: 1 },
  wideContent: {
    padding: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.xxxl,
  },
  wideColumn: {
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
    gap: Sizes.spacing.lg,
  },
  wideHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.md,
  },
  wideTitle: { ...Typography.title.lg },
  countBadge: {
    minWidth: 28,
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: 2,
    borderRadius: Sizes.borderRadius.full,
    alignItems: 'center',
  },
  countText: { ...Typography.label.md },
  list: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.md,
    padding: Sizes.spacing.md,
  },
  rowDivider: { borderTopWidth: 1 },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#FFFFFF', fontFamily: fonts.bold },
  name: { ...Typography.label.lg, flex: 1, minWidth: 0 },
  unblockButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
  },
  empty: {
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    paddingVertical: Sizes.spacing.xxxl,
  },
  emptyIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Sizes.spacing.sm,
  },
  emptyTitle: { ...Typography.title.md },
  emptyMessage: { ...Typography.body.md, textAlign: 'center', maxWidth: 360 },
  compactListContent: { padding: 16, gap: 12 },
  compactRow: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  compactName: { color: '#000', flex: 1 },
  compactUnblockButton: { flexDirection: 'row', alignItems: 'center', gap: 6 },
});

export default styles;
