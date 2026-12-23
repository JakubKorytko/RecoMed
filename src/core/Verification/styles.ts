import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  content: {
    padding: Sizes.spacing.lg,
    gap: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.xl,
  },
  contentWide: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
  },
  card: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.lg,
    gap: Sizes.spacing.sm,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
  },
  title: { ...Typography.title.md },
  body: { ...Typography.body.md },
  fact: { ...Typography.body.md },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});

export default styles;
