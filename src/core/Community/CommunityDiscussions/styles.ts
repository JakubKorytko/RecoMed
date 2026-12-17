import { StyleSheet } from 'react-native';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  sortTextActive: {
    ...Typography.label.md,
    color: Colors.primary[400],
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
  },
  discussionsSection: {
    paddingHorizontal: Sizes.spacing.lg,
    marginTop: Sizes.spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.md,
  },
  sectionTitle: {
    ...Typography.eyebrow,
    color: Colors.text.tertiary,
  },
});

export default styles;
