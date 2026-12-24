import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';
import withAlpha from '@src/theme/withAlpha';

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Sizes.spacing.md,
    backgroundColor: withAlpha(Colors.primary[500], 'soft'),
    paddingHorizontal: Sizes.spacing.lg,
    paddingVertical: Sizes.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.default,
  },
  text: {
    ...Typography.label.md,
    color: Colors.primary[400],
    flexShrink: 1,
  },
  markAll: {
    flexShrink: 1,
  },
  markAllText: {
    ...Typography.label.md,
    textAlign: 'right',
    color: Colors.primary[500],
  },
});

export default styles;
