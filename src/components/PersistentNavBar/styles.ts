import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  container: {
    borderColor: Colors.border.default,
    backgroundColor: Colors.background.secondary,
  },
  containerWide: {
    width: 124,
    minWidth: 124,
    maxWidth: 124,
    borderRightWidth: 1,
    paddingVertical: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.xs,
  },
  brandWide: {
    alignItems: 'center',
    paddingVertical: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.sm,
  },
  containerNarrow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingHorizontal: Sizes.spacing.xs,
    paddingTop: Sizes.spacing.sm,
    paddingBottom: Sizes.spacing.sm,
  },
  navItems: {
    gap: Sizes.spacing.xs,
  },
  navItemsWide: {
    flexDirection: 'column',
    position: 'relative',
  },
  navItemsNarrow: {
    flexDirection: 'row',
    flex: 1,
    // Five labels need the whole width of a 360 wide phone.
    gap: 0,
    position: 'relative',
  },
  item: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Sizes.borderRadius.lg,
  },
  itemWide: {
    width: '100%',
    paddingVertical: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.xs,
  },
  itemNarrow: { flex: 1, paddingVertical: Sizes.spacing.xs },
  iconContainer: {
    width: 40,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: Sizes.borderRadius.lg,
    overflow: 'hidden',
  },
  label: {
    marginTop: 2,
    fontSize: 11,
    lineHeight: 14,
    fontFamily: fonts.medium,
    textAlign: 'center',
  },
  tabSelectionPill: {
    position: 'absolute',
    borderRadius: Sizes.borderRadius.lg,
    overflow: 'hidden',
    zIndex: 0,
  },
  tabItemAbovePill: {
    zIndex: 1,
  },
  footerAction: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 'auto',
    marginBottom: Sizes.spacing.md,
    elevation: 8,
    boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.3)',
  },
});

export default styles;
