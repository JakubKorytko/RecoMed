import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  tabsContainer: {
    flexDirection: 'row',
    marginHorizontal: Sizes.spacing.lg,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.xs,
    marginBottom: Sizes.spacing.lg,
  },
  tabsContainerWide: {
    marginHorizontal: 0,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Sizes.spacing.xs,
    paddingVertical: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
  },
  activeTab: {
    backgroundColor: 'transparent',
  },
  tabText: {
    ...Typography.label.md,
  },
});

export default styles;
