import { StyleSheet } from 'react-native';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import { fabBaseStyle } from '#app/shared/fabStyles';

const styles = StyleSheet.create({
  threadFill: {
    flex: 1,
  },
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
  wideShell: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'stretch',
    minHeight: 0,
  },
  wideSidebar: {
    width: 400,
    flexShrink: 0,
    minHeight: 0,
    borderRightWidth: 1,
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.lg,
  },
  wideSidebarScroll: {
    flex: 1,
    minHeight: 0,
  },
  wideSidebarScrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
  },
  searchContainerWide: {
    paddingBottom: Sizes.spacing.sm,
  },
  wideChatPane: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
  },
  wideChatCard: {
    flex: 1,
    overflow: 'hidden',
    minHeight: 0,
  },
  searchContainer: {
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.md,
    paddingBottom: Sizes.spacing.sm,
  },
  fab: {
    ...fabBaseStyle,
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.3)',
  },
});

export default styles;
