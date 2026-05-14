import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const caseSectionStyles = StyleSheet.create({
  card: {
    marginBottom: Sizes.spacing.md,
  },
  sectionTitle: {
    ...Typography.title.md,
    marginBottom: Sizes.spacing.md,
  },
  text: {
    ...Typography.body.lg,
    lineHeight: 24,
  },
});

export default caseSectionStyles;
