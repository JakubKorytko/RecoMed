import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  row: {
    marginTop: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.md,
  },
  scrollHost: {
    width: '100%',
  },
  wrapContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.lg,
  },
  wrapContainerWide: {
    paddingHorizontal: 0,
  },
  scroll: {
    paddingHorizontal: Sizes.spacing.lg,
    gap: Sizes.spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.full,
    backgroundColor: Colors.background.secondary,
    borderWidth: 1,
    borderColor: Colors.border.default,
    gap: Sizes.spacing.xs,
  },
  text: {
    ...Typography.label.sm,
    color: Colors.text.secondary,
  },
});

export default styles;
