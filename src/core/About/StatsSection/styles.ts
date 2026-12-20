import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.background.secondary,
    marginHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.sm,
    paddingVertical: Sizes.spacing.xl,
    borderRadius: Sizes.borderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border.default,
  },
  item: {
    flex: 1,
    flexBasis: 0,
    minWidth: 0,
    alignItems: 'center',
    paddingHorizontal: Sizes.spacing.sm,
  },
  value: {
    ...Typography.headline.md,
    color: Colors.primary[500],
  },
  skeletonValue: {
    width: '58%',
    height: 26,
    borderRadius: 8,
  },
  label: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    marginTop: 4,
    textAlign: 'center',
  },
  divider: {
    width: 1,
    height: '80%',
    alignSelf: 'center',
    backgroundColor: Colors.border.default,
  },
});

export default styles;
