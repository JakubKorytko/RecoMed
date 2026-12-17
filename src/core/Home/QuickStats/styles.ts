import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: Sizes.spacing.lg,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    paddingVertical: Sizes.spacing.md,
    marginBottom: Sizes.spacing.lg,
  },
  item: {
    flex: 1,
    alignItems: 'center',
  },
  number: {
    ...Typography.headline.sm,
  },
  label: {
    ...Typography.body.sm,
    marginTop: 2,
  },
});

export default styles;
