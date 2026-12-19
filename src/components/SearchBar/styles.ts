import { StyleSheet } from 'react-native';
import Typography from '@src/theme/typography';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Sizes.borderRadius.lg,
    paddingHorizontal: Sizes.spacing.md,
    borderWidth: 1,
  },
  searchIcon: {
    marginRight: Sizes.spacing.sm,
  },
  input: {
    flex: 1,
    ...Typography.body.md,
    paddingVertical: Sizes.spacing.md,
  },
  inputNoOutline: {
    outlineWidth: 0,
    outlineStyle: 'solid',
    outlineColor: 'transparent',
  },
  clearButton: {
    marginLeft: Sizes.spacing.sm,
    padding: 2,
  },
});

export default styles;
