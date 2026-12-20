import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollView: { flex: 1 },
  scrollContent: {
    padding: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.xxxl,
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
  },
  scrollContentWide: { maxWidth: 1100 },
  wideRow: {
    flexDirection: 'row',
    gap: Sizes.spacing.lg,
    alignItems: 'flex-start',
  },
  wideCol: { flex: 1, minWidth: 0 },
  section: { marginBottom: Sizes.spacing.lg },
  sectionTitle: {
    ...Typography.eyebrow,
    marginBottom: Sizes.spacing.sm,
    marginLeft: Sizes.spacing.sm,
  },
  sectionCard: {
    padding: 0,
    overflow: 'hidden',
  },
  infoCard: {
    borderWidth: 1,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.sm,
  },
  infoTitle: {
    ...Typography.title.sm,
  },
  infoText: {
    ...Typography.body.sm,
    lineHeight: 20,
  },
});

export default styles;
