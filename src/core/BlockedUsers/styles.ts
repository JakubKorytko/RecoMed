import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  widePage: { flex: 1 },
  wideBody: {
    flex: 1,
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.lg,
  },
  wideLayout: {
    flex: 1,
    flexDirection: 'row',
    gap: Sizes.spacing.xl,
    minHeight: 0,
    alignItems: 'stretch',
  },
  wideSidebar: {
    flexBasis: 320,
    flexGrow: 0,
    flexShrink: 0,
    alignSelf: 'flex-start',
  },
  summaryCard: { gap: Sizes.spacing.md },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
  },
  summaryTitle: { fontSize: 18, fontFamily: fonts.bold },
  summaryText: { lineHeight: 20 },
  summaryMetric: { ...Typography.headline.md },
  wideMainScroll: { flex: 1, minHeight: 0, alignSelf: 'stretch' },
  wideMainScrollContent: {
    paddingBottom: Sizes.spacing.xl,
    alignItems: 'flex-start',
  },
  blockedGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    gap: Sizes.spacing.md,
    width: '100%',
  },
  blockedCard: {
    borderWidth: 1,
    borderRadius: 12,
    padding: Sizes.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: Sizes.spacing.lg,
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 280,
    minWidth: 280,
    maxWidth: '100%',
  },
  blockedName: { flex: 1, minWidth: 0 },
  unblockButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 0,
  },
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
  emptyText: { ...Typography.body.md, color: '#666' },
});

export default styles;
