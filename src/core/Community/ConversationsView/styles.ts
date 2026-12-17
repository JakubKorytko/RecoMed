import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import Colors from '@src/theme/colors';

const styles = StyleSheet.create({
  section: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.md,
  },
  headerWide: {
    paddingRight: 0,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
  },
  filterButtonText: {
    ...Typography.label.md,
    color: Colors.primary[500],
  },
  list: {
    backgroundColor: Colors.background.secondary,
    borderRadius: Sizes.borderRadius.lg,
    marginHorizontal: Sizes.spacing.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border.default,
  },
  listWide: {
    marginHorizontal: 0,
    backgroundColor: 'transparent',
    borderWidth: 0,
    borderRadius: 0,
  },
  sectionTitle: {
    ...Typography.eyebrow,
    color: Colors.text.tertiary,
    paddingHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.md,
  },
  sectionTitleWide: {
    paddingHorizontal: 0,
  },
});

export default styles;
