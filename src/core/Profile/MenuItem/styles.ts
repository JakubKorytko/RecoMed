import { StyleSheet } from 'react-native';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Sizes.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.default,
  },
  menuItemWide: {
    width: 240,
    flexGrow: 0,
    flexShrink: 0,
    alignSelf: 'stretch',
    borderBottomWidth: 0,
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    alignItems: 'flex-start',
  },
  menuIconContainer: {
    width: 36,
    height: 36,
    borderRadius: Sizes.borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Sizes.spacing.md,
  },
  menuContent: {
    flex: 1,
  },
  menuLabel: {
    ...Typography.body.lg,
  },
  menuValue: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    marginTop: 2,
  },
});

export default styles;
