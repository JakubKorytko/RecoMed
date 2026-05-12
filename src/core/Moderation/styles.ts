import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  scrollView: { flex: 1 },
  scrollContent: {
    padding: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.xxxl,
    gap: Sizes.spacing.md,
  },
  scrollContentWide: {
    paddingHorizontal: Sizes.spacing.xxxl,
    paddingTop: Sizes.spacing.xl,
  },
  widePage: { flex: 1, minHeight: 0 },
  wideShell: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Sizes.spacing.xl,
  },
  column: { flex: 1, minWidth: 0, gap: Sizes.spacing.xl },
  columnPanel: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.xl,
    padding: Sizes.spacing.lg,
  },
  historiesSection: { marginTop: Sizes.spacing.xl },
  unauthorizedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Sizes.spacing.lg,
  },
  unauthorizedText: { ...Typography.body.md, textAlign: 'center' },
});

export default styles;
