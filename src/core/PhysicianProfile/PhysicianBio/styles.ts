import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  bioCard: {
    marginHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.md,
  },
  bioCardWide: {
    marginHorizontal: 0,
  },
  sectionTitle: {
    ...Typography.title.md,
    marginBottom: Sizes.spacing.sm,
  },
  bioText: {
    ...Typography.body.md,
    lineHeight: 22,
  },
});

export default styles;
