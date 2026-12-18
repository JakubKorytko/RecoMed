import { StyleSheet } from 'react-native';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import { fabBaseStyle } from '#app/shared/fabStyles';
import withAlpha from '@src/theme/withAlpha';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
  },
  searchContainer: {
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.md,
    paddingBottom: Sizes.spacing.sm,
  },
  wideShell: {
    flex: 1,
    width: '100%',
    maxWidth: 1320,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'stretch',
    minHeight: 0,
    paddingHorizontal: Sizes.spacing.xxxl,
    paddingTop: Sizes.spacing.xl,
    gap: Sizes.spacing.xxxl,
  },
  wideSidebar: {
    width: 360,
    flexShrink: 0,
    minHeight: 0,
  },
  wideSidebarContent: {
    gap: Sizes.spacing.md,
    paddingBottom: Sizes.spacing.xxxl,
  },
  searchContainerWide: {
    paddingVertical: Sizes.spacing.sm,
  },
  wideScrollView: {
    flex: 1,
    minHeight: 0,
  },
  wideScrollContent: {
    maxWidth: 820,
    paddingBottom: Sizes.spacing.xxxl,
  },
  fab: {
    ...fabBaseStyle,
    boxShadow: `0px 4px 8px 0px ${withAlpha(Colors.primary[500], 'intense')}`,
  },
});

export default styles;
